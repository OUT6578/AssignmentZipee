import { useEffect, useMemo, useState } from "react"
import Loader from "@/components/Loader"
import SiteHeader from "@/components/SiteHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import CharacterCardsDetailPage from "./CharacterCardsDetailPage"
import {
  type Character,
  type CharacterWithMeta,
  type CharactersResponse,
  type Film,
  type Planet,
  type Species,
} from "@/types/star-wars"
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Film as FilmIcon,
  Filter,
  Ruler,
  Search,
  Weight,
} from "lucide-react"

const PAGE_SIZE = 9
const HUMAN_ID = "human"
const dataCache = new Map<string, unknown>()

const getSpeciesColor = (speciesName: string) => {
  const colorMap: Record<string, { bg: string; border: string; accent: string }> = {
    Human: { bg: "bg-blue-50", border: "border-blue-200", accent: "bg-blue-600" },
    Droid: { bg: "bg-gray-50", border: "border-gray-300", accent: "bg-gray-700" },
    Wookiee: { bg: "bg-amber-50", border: "border-amber-200", accent: "bg-amber-700" },
    Rodian: { bg: "bg-green-50", border: "border-green-200", accent: "bg-green-600" },
    Hutt: { bg: "bg-yellow-50", border: "border-yellow-200", accent: "bg-yellow-600" },
    "Yoda's species": { bg: "bg-emerald-50", border: "border-emerald-200", accent: "bg-emerald-600" },
    Trandoshan: { bg: "bg-lime-50", border: "border-lime-200", accent: "bg-lime-600" },
    "Mon Calamari": { bg: "bg-cyan-50", border: "border-cyan-200", accent: "bg-cyan-600" },
    Ewok: { bg: "bg-orange-50", border: "border-orange-200", accent: "bg-orange-600" },
    Sullustan: { bg: "bg-rose-50", border: "border-rose-200", accent: "bg-rose-600" },
    default: { bg: "bg-slate-50", border: "border-slate-200", accent: "bg-slate-600" },
  }

  return colorMap[speciesName] || colorMap.default
}

const getResource = async <T,>(url: string, signal?: AbortSignal): Promise<T> => {
  if (dataCache.has(url)) {
    return dataCache.get(url) as T
  }
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}`)
  }
  const data = (await response.json()) as T
  dataCache.set(url, data)
  return data
}

type Option = {
  id: string
  label: string
}

const CharacterCard = ({
  character,
  onViewDetails,
}: {
  character: CharacterWithMeta
  onViewDetails: (character: CharacterWithMeta) => void
}) => {
  const primarySpecies = character.speciesNames[0] ?? "Unknown"
  const colors = getSpeciesColor(primarySpecies)
  const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(character.name)}/400/300`

  return (
    <Card className={cn("group overflow-hidden border-2 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1", colors.border)}>
      <div className={cn("absolute top-3 right-3 z-10 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-xl backdrop-blur-sm", colors.accent)}>
        {primarySpecies}
      </div>
      <div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={imageUrl}
          alt={character.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className={cn(colors.bg, "border-t-4", colors.border)}>
        <CardHeader className="px-6 pb-4 pt-5">
          <CardTitle className="text-2xl font-black text-gray-900 transition-colors group-hover:text-blue-600">
            {character.name}
          </CardTitle>
          <CardDescription className="mt-2 flex flex-wrap items-center gap-2 text-base font-medium text-gray-600">
            <span className="font-semibold capitalize">{character.gender}</span>
            <span className="text-gray-400">•</span>
            <span>
              <span className="font-bold text-gray-700">Born</span> {character.birth_year}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-6 pb-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 rounded-lg border-2 border-gray-700 bg-white p-2.5 shadow-sm">
              <Ruler className="h-5 w-5 text-gray-900" />
              <div>
                <p className="text-xs font-bold text-gray-700">Height</p>
                <p className="text-sm font-black text-gray-900">{character.height} cm</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border-2 border-gray-700 bg-white p-2.5 shadow-sm">
              <Weight className="h-5 w-5 text-gray-900" />
              <div>
                <p className="text-xs font-bold text-gray-700">Mass</p>
                <p className="text-sm font-black text-gray-900">{character.mass} kg</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border-2 border-gray-700 bg-white p-2 text-center shadow-sm">
              <p className="mb-1 text-xs font-bold text-gray-700">Hair</p>
              <p className="text-xs font-black text-gray-900 capitalize">{character.hair_color}</p>
            </div>
            <div className="rounded-lg border-2 border-gray-700 bg-white p-2 text-center shadow-sm">
              <p className="mb-1 text-xs font-bold text-gray-700">Eyes</p>
              <p className="text-xs font-black text-gray-900 capitalize">{character.eye_color}</p>
            </div>
            <div className="rounded-lg border-2 border-gray-700 bg-white p-2 text-center shadow-sm">
              <p className="mb-1 text-xs font-bold text-gray-700">Skin</p>
              <p className="text-xs font-black text-gray-900 capitalize">{character.skin_color}</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 rounded-lg border-2 border-gray-700 bg-white p-2.5 shadow-sm">
            <FilmIcon className="h-5 w-5 text-gray-900" />
            <span className="text-sm font-bold text-gray-900">
              <span className="font-black text-gray-900">{character.filmIds.length}</span> Films
            </span>
          </div>
        </CardContent>
        <CardFooter className="px-6 pb-6 pt-2">
          <Button onClick={() => onViewDetails(character)} className="w-full border-2 border-gray-800 bg-gray-900 py-6 text-base font-bold text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl">
            View Full Details
          </Button>
        </CardFooter>
      </div>
    </Card>
  )
}

const CharactersPage = () => {
  const [characters, setCharacters] = useState<CharacterWithMeta[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [homeworldFilter, setHomeworldFilter] = useState("all")
  const [speciesFilter, setSpeciesFilter] = useState("all")
  const [filmFilter, setFilmFilter] = useState("all")
  const [homeworldOptions, setHomeworldOptions] = useState<Option[]>([])
  const [speciesOptions, setSpeciesOptions] = useState<Option[]>([])
  const [filmOptions, setFilmOptions] = useState<Option[]>([])
  const [activeCharacter, setActiveCharacter] = useState<CharacterWithMeta | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    let mounted = true

    const loadCharacters = async () => {
      setLoading(true)
      setError(null)

      try {
        const aggregated: Character[] = []
        let nextUrl: string | null = "https://swapi.dev/api/people/?page=1"

        while (nextUrl) {
          const pageData = await getResource<CharactersResponse>(nextUrl, controller.signal)
          aggregated.push(...pageData.results)
          nextUrl = pageData.next
        }

        const homeworldSet = new Set<string>()
        const speciesSet = new Set<string>()
        const filmSet = new Set<string>()

        for (const entry of aggregated) {
          homeworldSet.add(entry.homeworld)
          entry.species.forEach((specie) => speciesSet.add(specie))
          entry.films.forEach((film) => filmSet.add(film))
        }

        const [homeworldEntries, speciesEntries, filmEntries] = await Promise.all([
          Promise.all(
            Array.from(homeworldSet).map(async (url) => {
              const planet = await getResource<Planet>(url, controller.signal)
              return [url, planet.name] as const
            })
          ),
          Promise.all(
            Array.from(speciesSet).map(async (url) => {
              const specie = await getResource<Species>(url, controller.signal)
              return [url, specie.name] as const
            })
          ),
          Promise.all(
            Array.from(filmSet).map(async (url) => {
              const film = await getResource<Film>(url, controller.signal)
              return [url, film.title] as const
            })
          ),
        ])

        const homeworldMap = new Map(homeworldEntries)
        const speciesMap = new Map(speciesEntries)
        speciesMap.set(HUMAN_ID, "Human")
        const filmMap = new Map(filmEntries)

        if (!mounted) return

        setHomeworldOptions(
          Array.from(homeworldMap.entries())
            .map(([id, label]) => ({ id, label }))
            .sort((a, b) => a.label.localeCompare(b.label))
        )
        const speciesList = Array.from(speciesMap.entries())
          .map(([id, label]) => ({ id, label }))
          .sort((a, b) => a.label.localeCompare(b.label))
        setSpeciesOptions(speciesList)
        setFilmOptions(
          Array.from(filmMap.entries())
            .map(([id, label]) => ({ id, label }))
            .sort((a, b) => a.label.localeCompare(b.label))
        )

        const enriched = aggregated.map<CharacterWithMeta>((character) => {
          const speciesIds = character.species.length ? character.species : [HUMAN_ID]
          const speciesNames = speciesIds.map((id) => speciesMap.get(id) ?? "Unknown")
          const filmIds = character.films
          const filmTitles = filmIds.map((id) => filmMap.get(id) ?? "Unknown")
          const homeworldName = homeworldMap.get(character.homeworld) ?? "Unknown"

          return {
            ...character,
            id: character.url,
            speciesIds,
            speciesNames,
            filmIds,
            filmTitles,
            homeworldId: character.homeworld,
            homeworldName,
          }
        })

        setCharacters(enriched)
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        setError(err instanceof Error ? err.message : "Unable to load characters")
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    void loadCharacters()

    return () => {
      mounted = false
      controller.abort()
    }
  }, [])

  const filteredCharacters = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return characters.filter((character) => {
      if (query && !character.name.toLowerCase().includes(query)) return false
      if (homeworldFilter !== "all" && character.homeworldId !== homeworldFilter) return false
      if (speciesFilter !== "all" && !character.speciesIds.includes(speciesFilter)) return false
      if (filmFilter !== "all" && !character.filmIds.includes(filmFilter)) return false
      return true
    })
  }, [characters, searchTerm, homeworldFilter, speciesFilter, filmFilter])

  useEffect(() => {
    setPage(1)
  }, [searchTerm, homeworldFilter, speciesFilter, filmFilter])

  const totalPages = Math.max(1, Math.ceil(filteredCharacters.length / PAGE_SIZE))

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages))
  }, [totalPages])

  const paginatedCharacters = useMemo(
    () => filteredCharacters.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredCharacters, page]
  )

  if (activeCharacter) {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
        <SiteHeader />
        <CharacterCardsDetailPage
          character={activeCharacter}
          onBack={() => setActiveCharacter(null)}
          fetchResource={getResource}
        />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-6">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 shadow-2xl">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InN0YXJzIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMykiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIvPjxjaXJjbGUgY3g9IjQ1IiBjeT0iMTUiIHI9IjAuNSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjQpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3N0YXJzKSIvPjwvc3ZnPg==')] opacity-40" />
              <div className="relative space-y-3">
                <h1 className="text-5xl font-black tracking-tight text-white drop-shadow-lg">
                  Star Wars <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">Characters</span>
                </h1>
                <p className="text-lg font-medium text-blue-100">Explore heroes and villains from a galaxy far, far away.</p>
              </div>
            </div>
            <Card className="border-4 border-purple-600 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 shadow-2xl">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center gap-3 text-3xl font-black text-purple-900">
                  <Filter className="h-8 w-8 text-purple-700" />
                  Discovery Controls
                </CardTitle>
                <CardDescription className="text-lg font-bold text-purple-800">
                  Search and filter the archive using canonical metadata from the Jedi Council.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-end gap-6">
                  <div className="flex min-w-[280px] flex-1 flex-col gap-3">
                    <Label htmlFor="search" className="text-lg font-black text-purple-900">Search by name</Label>
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-purple-700" />
                      <Input
                        id="search"
                        placeholder="eg. Skywalker"
                        className="border-4 border-purple-600 bg-white pl-12 text-lg font-bold text-purple-900 placeholder:font-bold placeholder:text-purple-500 focus:border-pink-600 h-16 shadow-lg"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex w-[220px] flex-col gap-3">
                    <Label className="text-lg font-black text-blue-900">Homeworld</Label>
                    <Select value={homeworldFilter} onValueChange={setHomeworldFilter}>
                      <SelectTrigger className="w-full border-4 border-blue-600 bg-white text-lg font-bold text-blue-900 h-16 shadow-lg">
                        <SelectValue placeholder="All homeworlds" className="font-bold text-blue-900" />
                      </SelectTrigger>
                      <SelectContent className="border-4 border-blue-600">
                        <SelectItem value="all" className="text-lg font-bold text-blue-900">All homeworlds</SelectItem>
                        {homeworldOptions.map((option) => (
                          <SelectItem key={option.id} value={option.id} className="text-lg font-bold text-blue-900">
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex w-[220px] flex-col gap-3">
                    <Label className="text-lg font-black text-green-900">Species</Label>
                    <Select value={speciesFilter} onValueChange={setSpeciesFilter}>
                      <SelectTrigger className="w-full border-4 border-green-600 bg-white text-lg font-bold text-green-900 h-16 shadow-lg">
                        <SelectValue placeholder="All species" className="font-bold text-green-900" />
                      </SelectTrigger>
                      <SelectContent className="border-4 border-green-600">
                        <SelectItem value="all" className="text-lg font-bold text-green-900">All species</SelectItem>
                        {speciesOptions.map((option) => (
                          <SelectItem key={option.id} value={option.id} className="text-lg font-bold text-green-900">
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex w-[220px] flex-col gap-3">
                    <Label className="text-lg font-black text-orange-900">Film</Label>
                    <Select value={filmFilter} onValueChange={setFilmFilter}>
                      <SelectTrigger className="w-full border-4 border-orange-600 bg-white text-lg font-bold text-orange-900 h-16 shadow-lg">
                        <SelectValue placeholder="All films" className="font-bold text-orange-900" />
                      </SelectTrigger>
                      <SelectContent className="border-4 border-orange-600">
                        <SelectItem value="all" className="text-lg font-bold text-orange-900">All films</SelectItem>
                        {filmOptions.map((option) => (
                          <SelectItem key={option.id} value={option.id} className="text-lg font-bold text-orange-900">
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {loading && (
            <div className="flex justify-center py-32">
              <Loader label="Loading characters..." />
            </div>
          )}

          {!loading && error && (
            <Alert variant="destructive" className="mb-8 border-2 border-red-800 bg-red-50 shadow-lg">
              <AlertCircle className="h-5 w-5" />
              <AlertDescription className="font-bold text-red-900">{error}</AlertDescription>
            </Alert>
          )}

          {!loading && !error && (
            <>
              {paginatedCharacters.length === 0 ? (
                <Alert className="mb-8 border-2 border-amber-800 bg-amber-50 shadow-lg">
                  <AlertCircle className="h-5 w-5 text-amber-900" />
                  <AlertDescription className="font-bold text-amber-900">
                    No characters match the selected filters.
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {paginatedCharacters.map((character) => (
                    <CharacterCard key={character.id} character={character} onViewDetails={setActiveCharacter} />
                  ))}
                </div>
              )}

              <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-gray-800 bg-white p-5 shadow-xl sm:flex-row">
                <Button
                  variant="outline"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page === 1}
                  className="border-2 border-gray-800 bg-gray-900 font-bold text-white shadow-md hover:bg-gray-800 hover:shadow-lg disabled:opacity-50"
                >
                  <ChevronLeft className="mr-2 h-5 w-5" /> Previous
                </Button>
                <div className="text-base font-bold text-gray-900">
                  Page <span className="text-xl text-gray-900">{page}</span> of <span className="text-lg">{totalPages}</span>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                  disabled={page === totalPages}
                  className="border-2 border-gray-800 bg-gray-900 font-bold text-white shadow-md hover:bg-gray-800 hover:shadow-lg disabled:opacity-50"
                >
                  Next <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  )
}

export default CharactersPage
