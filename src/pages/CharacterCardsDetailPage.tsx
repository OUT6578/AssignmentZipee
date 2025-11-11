import { useEffect, useMemo, useState } from "react"
import Loader from "../components/Loader"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Alert, AlertDescription } from "../components/ui/alert"
import {
  Film as FilmIcon,
  ArrowLeft,
  Globe,
  Ruler,
  Weight,
  Users,
  Rocket,
  Car,
  Sparkles,
} from "lucide-react"
import {
  type CharacterWithMeta,
  type Film,
  type Planet,
  type Species,
  type Starship,
  type Vehicle,
} from "@/types/star-wars"

const HUMAN_ID = "human"

type CharacterCardsDetailPageProps = {
  character: CharacterWithMeta
  onBack: () => void
  fetchResource: <T,>(url: string, signal?: AbortSignal) => Promise<T>
}

type SpeciesSummary = Species & { source: string }

const formatNumber = (value: string) => {
  if (value === "unknown" || value === "n/a") return "Unknown"
  const numeric = Number(value.replace(/,/g, ""))
  if (Number.isNaN(numeric)) return value
  return numeric.toLocaleString()
}

const formatDate = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Unknown"
  return date.toLocaleDateString("en-GB")
}

const CharacterCardsDetailPage = ({ character, onBack, fetchResource }: CharacterCardsDetailPageProps) => {
  const [homeworld, setHomeworld] = useState<Planet | null>(null)
  const [speciesDetails, setSpeciesDetails] = useState<SpeciesSummary[]>([])
  const [filmDetails, setFilmDetails] = useState<Film[]>([])
  const [vehicleDetails, setVehicleDetails] = useState<Vehicle[]>([])
  const [starshipDetails, setStarshipDetails] = useState<Starship[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    let mounted = true

    const loadDetails = async () => {
      setLoading(true)
      setError(null)

      try {
        const homeworldPromise = fetchResource<Planet>(character.homeworld, controller.signal).catch(() => null)
        const speciesUrls = character.speciesIds.filter((id) => id.startsWith("http"))
        const speciesPromise = Promise.all(
          speciesUrls.map((url:any) => fetchResource<Species>(url, controller.signal).then((value) => ({ ...value, source: url })).catch(() => null))
        )
        const filmsPromise = Promise.all(
          character.filmIds.map((url:any) => fetchResource<Film>(url, controller.signal).catch(() => null))
        )
        const vehiclesPromise = Promise.all(
          character.vehicles.map((url:any) => fetchResource<Vehicle>(url, controller.signal).catch(() => null))
        )
        const starshipsPromise = Promise.all(
          character.starships.map((url:any) => fetchResource<Starship>(url, controller.signal).catch(() => null))
        )

        const [homeworldData, speciesData, filmsData, vehiclesData, starshipsData] = await Promise.all([
          homeworldPromise,
          speciesPromise,
          filmsPromise,
          vehiclesPromise,
          starshipsPromise,
        ])

        if (!mounted) return

        const resolvedSpecies: SpeciesSummary[] = []
        if (character.speciesIds.includes(HUMAN_ID)) {
          resolvedSpecies.push({
            name: "Human",
            classification: "Humanoid",
            designation: "sentient",
            language: "Basic",
            source: HUMAN_ID,
          })
        }
        speciesData.filter(Boolean).forEach((entry) => {
          if (entry) {
            resolvedSpecies.push(entry)
          }
        })

        setHomeworld(homeworldData)
        setSpeciesDetails(resolvedSpecies)
        setFilmDetails(filmsData.filter(Boolean) as Film[])
        setVehicleDetails(vehiclesData.filter(Boolean) as Vehicle[])
        setStarshipDetails(starshipsData.filter(Boolean) as Starship[])
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to load dossier")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    void loadDetails()

    return () => {
      mounted = false
      controller.abort()
    }
  }, [character, fetchResource])

  const heightMeters = useMemo(() => {
    const numeric = Number(character.height)
    if (Number.isNaN(numeric)) return "Unknown"
    return (numeric / 100).toFixed(2)
  }, [character.height])

  const massKilograms = useMemo(() => {
    if (character.mass === "unknown") return "Unknown"
    const numeric = Number(character.mass.replace(/,/g, ""))
    if (Number.isNaN(numeric)) return character.mass
    return numeric.toLocaleString()
  }, [character.mass])

  const heroImage = useMemo(
    () => `https://picsum.photos/seed/${encodeURIComponent(character.name)}/1200/600`,
    [character.name]
  )

  return (
    <main className="flex-1">
      <section className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack} 
            className="gap-2 rounded-xl border-2 border-gray-800 bg-red-900 font-bold text-white shadow-md hover:bg-gray-800 hover:shadow-lg"
          >
            <ArrowLeft className="h-5 w-5" />
            Back 
          </Button>
          <div className="text-right text-sm font-semibold text-gray-600">
            Added on <span className="font-bold text-gray-900">{formatDate(character.created)}</span>
          </div>
        </div>

        {loading && (
          <div className="mt-12 flex justify-center">
            <Loader label="Loading dossier..." />
          </div>
        )}

        {!loading && error && (
          <Alert variant="destructive" className="mt-8 border border-destructive/40 bg-destructive/10">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!loading && !error && (
          <div className="mt-8 space-y-8">
            <div className="overflow-hidden rounded-2xl border-2 border-gray-800 bg-white shadow-2xl">
              <div className="relative h-72 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <img src={heroImage} alt={character.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
                  <div className="inline-flex w-fit items-center gap-3 rounded-full border-2 border-gray-800 bg-gray-900 px-5 py-2 text-sm font-bold text-white shadow-lg">
                    <Sparkles className="h-4 w-4" />
                    {speciesDetails.length > 0 ? speciesDetails.map((entry) => entry.name).join(" • ") : character.speciesNames.join(" • ")}
                  </div>
                  <h1 className="text-5xl font-black text-white drop-shadow-2xl md:text-6xl">{character.name}</h1>
                  <p className="text-lg font-semibold text-white/90">
                    {character.gender ? `${character.gender.toString().toUpperCase()} · ` : ""}
                    Born {character.birth_year}
                  </p>
                </div>
              </div>
              <div className="grid gap-6 p-8 lg:grid-cols-12">
                <Card className="lg:col-span-4 border-2 border-gray-800 bg-white shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-black text-gray-900">Vital Statistics</CardTitle>
                    <CardDescription className="font-bold text-gray-700">Physical measurements sourced from Imperial records.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Ruler className="h-5 w-5 text-gray-900" />
                        <div>
                          <p className="text-xs font-bold uppercase text-gray-700">Height</p>
                          <p className="text-lg font-black text-gray-900">{heightMeters} m</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Weight className="h-5 w-5 text-gray-900" />
                        <div>
                          <p className="text-xs font-bold uppercase text-gray-700">Mass</p>
                          <p className="text-lg font-black text-gray-900">{massKilograms} kg</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs font-bold uppercase text-gray-700">Hair</p>
                        <p className="font-black capitalize text-gray-900">{character.hair_color}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase text-gray-700">Eyes</p>
                        <p className="font-black capitalize text-gray-900">{character.eye_color}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase text-gray-700">Skin</p>
                        <p className="font-black capitalize text-gray-900">{character.skin_color}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase text-gray-700">Gender</p>
                        <p className="font-black capitalize text-gray-900">{character.gender}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="lg:col-span-8 border-2 border-gray-800 bg-white shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-black text-gray-900">Homeworld Dossier</CardTitle>
                    <CardDescription className="font-bold text-gray-700">Ecological and population metrics from SWAPI datasets.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border-2 border-gray-700 bg-white p-4">
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-gray-900" />
                          <div>
                            <p className="text-xs font-bold uppercase text-gray-700">Name</p>
                            <p className="text-base font-black text-gray-900">{homeworld?.name ?? character.homeworldName}</p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl border-2 border-gray-700 bg-white p-4">
                        <div className="flex items-center gap-3">
                          <Users className="h-5 w-5 text-gray-900" />
                          <div>
                            <p className="text-xs font-bold uppercase text-gray-700">Population</p>
                            <p className="text-base font-black text-gray-900">{homeworld ? formatNumber(homeworld.population) : "Unknown"}</p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl border-2 border-gray-700 bg-white p-4">
                        <p className="text-xs font-bold uppercase text-gray-700">Terrain</p>
                        <p className="text-base font-black text-gray-900">{homeworld?.terrain ?? "Unknown"}</p>
                      </div>
                      <div className="rounded-xl border-2 border-gray-700 bg-white p-4">
                        <p className="text-xs font-bold uppercase text-gray-700">Climate</p>
                        <p className="text-base font-black text-gray-900">{homeworld?.climate ?? "Unknown"}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="border-4 border-orange-500 bg-gradient-to-br from-orange-50 to-amber-50 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-black text-orange-900">Filmography</CardTitle>
                  <CardDescription className="text-lg font-bold text-orange-700">Canonical Star Wars episodes featuring this character.</CardDescription>
                </CardHeader>
                <CardContent>
                  {filmDetails.length === 0 ? (
                    <p className="text-lg font-bold text-orange-600">No film appearances recorded.</p>
                  ) : (
                    <ul className="space-y-4">
                      {filmDetails.map((film) => (
                        <li key={film.title} className="rounded-xl border-3 border-orange-400 bg-white p-5 shadow-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <FilmIcon className="h-6 w-6 text-orange-600" />
                              <span className="text-lg font-black text-orange-900">{film.title}</span>
                            </div>
                            <span className="text-sm font-bold uppercase text-orange-700">
                              {formatDate(film.release_date)}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>

              <Card className="border-4 border-cyan-500 bg-gradient-to-br from-cyan-50 to-blue-50 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-black text-cyan-900">Species</CardTitle>
                  <CardDescription className="text-lg font-bold text-cyan-700">Taxonomy and sentience information from the Jedi Archives.</CardDescription>
                </CardHeader>
                <CardContent>
                  {speciesDetails.length === 0 ? (
                    <p className="text-lg font-bold text-cyan-600">Species data unavailable.</p>
                  ) : (
                    <ul className="space-y-4">
                      {speciesDetails.map((specie) => (
                        <li key={specie.name} className="rounded-xl border-3 border-cyan-400 bg-white p-5 shadow-lg">
                          <p className="text-lg font-black text-cyan-900">{specie.name}</p>
                          <p className="text-sm font-bold uppercase text-cyan-700">Classification: {specie.classification}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="border-4 border-rose-500 bg-gradient-to-br from-rose-50 to-pink-50 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-black text-rose-900">Starships</CardTitle>
                  <CardDescription className="text-lg font-bold text-rose-700">Registry of spacefaring vessels piloted.</CardDescription>
                </CardHeader>
                <CardContent>
                  {starshipDetails.length === 0 ? (
                    <p className="text-lg font-bold text-rose-600">No recorded starships.</p>
                  ) : (
                    <ul className="space-y-4">
                      {starshipDetails.map((ship) => (
                        <li key={ship.name} className="rounded-xl border-3 border-rose-400 bg-white p-5 shadow-lg">
                          <div className="flex items-center gap-4">
                            <Rocket className="h-6 w-6 text-rose-600" />
                            <div>
                              <p className="text-lg font-black text-rose-900">{ship.name}</p>
                              <p className="text-sm font-bold uppercase text-rose-700">{ship.starship_class}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
              <Card className="border-4 border-teal-500 bg-gradient-to-br from-teal-50 to-emerald-50 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-black text-teal-900">Vehicles</CardTitle>
                  <CardDescription className="text-lg font-bold text-teal-700">Ground or atmospheric vehicles operated.</CardDescription>
                </CardHeader>
                <CardContent>
                  {vehicleDetails.length === 0 ? (
                    <p className="text-lg font-bold text-teal-600">No recorded vehicles.</p>
                  ) : (
                    <ul className="space-y-4">
                      {vehicleDetails.map((vehicle) => (
                        <li key={vehicle.name} className="rounded-xl border-3 border-teal-400 bg-white p-5 shadow-lg">
                          <div className="flex items-center gap-4">
                            <Car className="h-6 w-6 text-teal-600" />
                            <div>
                              <p className="text-lg font-black text-teal-900">{vehicle.name}</p>
                              <p className="text-sm font-bold uppercase text-teal-700">{vehicle.model}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card className="border-4 border-indigo-600 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-3xl font-black text-indigo-900">Appearances Summary</CardTitle>
                <CardDescription className="text-xl font-bold text-indigo-800">Quick metrics for missions and briefings.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
                  <div className="rounded-2xl border-4 border-blue-500 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-8 shadow-2xl transform transition-transform hover:scale-105">
                    <p className="text-base font-black uppercase text-white">Films</p>
                    <p className="text-5xl font-black text-white">{character.filmIds.length}</p>
                  </div>
                  <div className="rounded-2xl border-4 border-purple-500 bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 p-8 shadow-2xl transform transition-transform hover:scale-105">
                    <p className="text-base font-black uppercase text-white">Starships</p>
                    <p className="text-5xl font-black text-white">{character.starships.length}</p>
                  </div>
                  <div className="rounded-2xl border-4 border-pink-500 bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 p-8 shadow-2xl transform transition-transform hover:scale-105">
                    <p className="text-base font-black uppercase text-white">Vehicles</p>
                    <p className="text-5xl font-black text-white">{character.vehicles.length}</p>
                  </div>
                  <div className="rounded-2xl border-4 border-amber-500 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 p-8 shadow-2xl transform transition-transform hover:scale-105">
                    <p className="text-base font-black uppercase text-white">Date Added</p>
                    <p className="text-2xl font-black text-white">{formatDate(character.created)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </section>
    </main>
  )
}

export default CharacterCardsDetailPage
