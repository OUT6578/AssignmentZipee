import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import App from "@/App"
import { AuthProvider } from "@/lib/auth"

const SESSION_KEY = "sw.session"

const mockSession = {
  token: "token-test",
  refreshToken: "refresh-test",
  expiresAt: Date.now() + 60_000,
  user: { username: "jedi@force.com" },
}

describe("Characters page detail navigation", () => {
  beforeEach(() => {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(mockSession))
  })

  afterEach(() => {
    window.localStorage.clear()
    vi.restoreAllMocks()
  })

  it("opens the detail dossier with full character metadata", async () => {
    const responseMap: Record<string, unknown> = {
      "https://swapi.dev/api/people/?page=1": {
        count: 1,
        next: null,
        previous: null,
        results: [
          {
            name: "Luke Skywalker",
            height: "172",
            mass: "77",
            hair_color: "blond",
            skin_color: "fair",
            eye_color: "blue",
            birth_year: "19BBY",
            gender: "male",
            homeworld: "https://swapi.dev/api/planets/1/",
            films: ["https://swapi.dev/api/films/1/"],
            species: [],
            vehicles: ["https://swapi.dev/api/vehicles/14/", "https://swapi.dev/api/vehicles/30/"],
            starships: ["https://swapi.dev/api/starships/12/", "https://swapi.dev/api/starships/22/"],
            created: "2014-12-09T13:50:51.644000Z",
            edited: "2014-12-20T21:17:56.891000Z",
            url: "https://swapi.dev/api/people/1/",
          },
        ],
      },
      "https://swapi.dev/api/planets/1/": {
        name: "Tatooine",
        climate: "arid",
        terrain: "desert",
        population: "200000",
      },
      "https://swapi.dev/api/films/1/": {
        title: "A New Hope",
        episode_id: 4,
        release_date: "1977-05-25",
      },
      "https://swapi.dev/api/vehicles/14/": {
        name: "Snowspeeder",
        model: "t-47 airspeeder",
        manufacturer: "Incom corporation",
      },
      "https://swapi.dev/api/vehicles/30/": {
        name: "Imperial Speeder Bike",
        model: "74-Z speeder bike",
        manufacturer: "Aratech Repulsor Company",
      },
      "https://swapi.dev/api/starships/12/": {
        name: "X-wing",
        model: "T-65 X-wing",
        manufacturer: "Incom Corporation",
        starship_class: "Starfighter",
      },
      "https://swapi.dev/api/starships/22/": {
        name: "Imperial shuttle",
        model: "Lambda-class T-4a shuttle",
        manufacturer: "Sienar Fleet Systems",
        starship_class: "Armed government transport",
      },
    }

    vi.spyOn(global, "fetch").mockImplementation(async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url
      const payload = responseMap[url]

      if (!payload) {
        return new Response("{}", {
          status: 404,
          headers: { "Content-Type": "application/json" },
        })
      }

      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    })

    render(
      <AuthProvider>
        <App />
      </AuthProvider>
    )

    const cardTitle = await screen.findByText("Luke Skywalker")
    expect(cardTitle).toBeInTheDocument()

    await userEvent.click(screen.getByRole("button", { name: /view full details/i }))

    expect(await screen.findByRole("heading", { name: "Luke Skywalker" })).toBeInTheDocument()
    expect(await screen.findByText("Homeworld dossier")).toBeInTheDocument()
    expect(screen.getByText("1.72 m")).toBeInTheDocument()
    expect(screen.getByText("77 kg")).toBeInTheDocument()
    expect(screen.getAllByText("Tatooine")[0]).toBeInTheDocument()
    expect(screen.getByText("A New Hope")).toBeInTheDocument()
  })
})
