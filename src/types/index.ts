import type { IconType } from 'react-icons'

export interface Character {
  name: string
  role: string
  saber: string
  species: string
  homeworld: string
  affiliation: string
  blurb: string
  quote: string
}

export interface EraEvent {
  year: string
  text: string
}

export interface Era {
  id: string
  index: string
  name: string
  subtitle: string
  period: string
  saber: string
  glow: string
  planet: string
  tagline: string
  lore: string[]
  events: EraEvent[]
  quote: { text: string; author: string }
  characters: Character[]
  trailer: string
}

export interface NavItem {
  label: string
  href: string
}

export interface CreditItem {
  icon: IconType
  label: string
  href: string
}
