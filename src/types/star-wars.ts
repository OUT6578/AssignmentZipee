export type Gender = "male" | "female" | "n/a" | "hermaphrodite" | "none" | "unknown"

export interface Character {
  name: string
  height: string
  mass: string
  hair_color: string
  skin_color: string
  eye_color: string
  birth_year: string
  gender: Gender | string
  homeworld: string
  films: string[]
  species: string[]
  vehicles: string[]
  starships: string[]
  created: string
  edited: string
  url: string
}

export interface CharactersResponse {
  count: number
  next: string | null
  previous: string | null
  results: Character[]
}

export interface Planet {
  name: string
  climate: string
  terrain: string
  population: string
}

export interface Species {
  name: string
  classification: string
  designation?: string
  language?: string
}

export interface Film {
  title: string
  episode_id: number
  release_date: string
}

export interface Vehicle {
  name: string
  model: string
  manufacturer: string
}

export interface Starship {
  name: string
  model: string
  manufacturer: string
  starship_class: string
}

export type CharacterWithMeta = Character & {
  id: string
  speciesNames: string[]
  speciesIds: string[]
  homeworldName: string
  homeworldId: string
  filmTitles: string[]
  filmIds: string[]
}
