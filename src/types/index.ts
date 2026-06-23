import type { IconType } from 'react-icons'

export interface Character {
  name: string
  role: string
  saber: string
  blurb: string
}

export interface Era {
  id: string
  index: string
  name: string
  subtitle: string
  period: string
  saber: string
  glow: string
  description: string
  planet: string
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
