import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa'
import { SiVercel } from 'react-icons/si'
import type { Era, NavItem, CreditItem } from '../types'

export const eras: Era[] = [
  {
    id: 'republica',
    index: 'I',
    name: 'A República',
    subtitle: 'A Era da Alta República',
    period: '32 ABY — 19 ABY',
    saber: '#3b82f6',
    glow: 'rgba(59,130,246,0.5)',
    planet: 'Coruscant',
    description:
      'A Ordem Jedi está no auge de seu poder. Mil gerações de guardiões da paz protegem a galáxia sob a luz da República. Mas nas sombras, os Sith aguardam — e as Guerras Clônicas estão prestes a consumir tudo.',
    characters: [
      { name: 'Obi-Wan Kenobi', role: 'Mestre Jedi', saber: '#3b82f6', blurb: 'O Negociador. Guardião do código, mentor do Escolhido.' },
      { name: 'Anakin Skywalker', role: 'O Escolhido', saber: '#3b82f6', blurb: 'Prodígio da Força destinado a trazer o equilíbrio — ou a destruí-lo.' },
      { name: 'Mace Windu', role: 'Mestre do Conselho', saber: '#7c3aed', blurb: 'A lâmina púrpura. O único a empunhar a Vaapad.' },
      { name: 'Yoda', role: 'Grão-Mestre', saber: '#22c55e', blurb: 'Novecentos anos de sabedoria em um metro de altura.' },
    ],
    trailer: 'Yx6F46-_3Ec',
  },
  {
    id: 'imperio',
    index: 'II',
    name: 'O Império',
    subtitle: 'A Trilogia Original',
    period: '19 ABY — 4 DBY',
    saber: '#ef4444',
    glow: 'rgba(239,68,68,0.5)',
    planet: 'Estrela da Morte',
    description:
      'A República caiu. Darth Vader caça os últimos Jedi enquanto o Império domina a galáxia pelo medo. Mas em um planeta deserto esquecido, uma nova esperança desperta — e o filho do Escolhido erguerá a lâmina de seu pai.',
    characters: [
      { name: 'Darth Vader', role: 'Lorde Sith', saber: '#ef4444', blurb: 'Mais máquina que homem. O punho de ferro do Imperador.' },
      { name: 'Luke Skywalker', role: 'O Último Jedi', saber: '#22c55e', blurb: 'Um fazendeiro que se tornou a esperança da galáxia.' },
      { name: 'Leia Organa', role: 'Princesa & Líder Rebelde', saber: '#e5e7eb', blurb: 'A alma da Aliança Rebelde. Inflexível.' },
      { name: 'Han Solo', role: 'Contrabandista', saber: '#e5e7eb', blurb: 'O malandro do Millennium Falcon. Atira primeiro.' },
    ],
    trailer: 'oVxcQQXXxGQ',
  },
  {
    id: 'resistencia',
    index: 'III',
    name: 'A Resistência',
    subtitle: 'A Trilogia Sequência',
    period: '34 DBY — 35 DBY',
    saber: '#a855f7',
    glow: 'rgba(168,85,247,0.5)',
    planet: 'Exegol',
    description:
      'Décadas após a queda do Império, a Primeira Ordem renasce das cinzas. Uma sucateira de Jakku descobre que a Força corre em suas veias — e o último confronto entre a luz e a escuridão decidirá o destino de toda a galáxia.',
    characters: [
      { name: 'Rey', role: 'A Última Esperança', saber: '#fbbf24', blurb: 'Ninguém de lugar nenhum que se tornou tudo.' },
      { name: 'Kylo Ren', role: 'Líder Supremo', saber: '#ef4444', blurb: 'Neto de Vader, dilacerado entre dois mundos.' },
      { name: 'Finn', role: 'Ex-Stormtrooper', saber: '#e5e7eb', blurb: 'Largou o capacete. Encontrou uma causa.' },
      { name: 'Poe Dameron', role: 'Melhor Piloto da Resistência', saber: '#f97316', blurb: 'Imprudente, leal, e o melhor atrás de um manche.' },
    ],
    trailer: 'rTHlyTphWP0',
  },
  {
    id: 'orla',
    index: 'IV',
    name: 'A Orla Exterior',
    subtitle: 'A Era Mandaloriana',
    period: '9 DBY — Nova República',
    saber: '#22c55e',
    glow: 'rgba(34,197,94,0.45)',
    planet: 'Nevarro',
    description:
      'Nas franjas esquecidas da galáxia, onde a Nova República mal alcança, um caçador de recompensas solitário encontra uma criança com um dom antigo. Entre poeira e beskar, nasce um laço que reacende velhas lendas.',
    characters: [
      { name: 'Din Djarin', role: 'O Mandaloriano', saber: '#9ca3af', blurb: 'Este é o caminho. Armadura de beskar, código de ferro.' },
      { name: 'Grogu', role: 'A Criança', saber: '#22c55e', blurb: 'Cinquenta anos de idade, sensível à Força, irresistível.' },
      { name: 'Ahsoka Tano', role: 'Jedi Renegada', saber: '#e5e7eb', blurb: 'Aprendiz de Anakin. Saiu da Ordem, nunca da luz.' },
      { name: 'Bo-Katan Kryze', role: 'Herdeira de Mandalore', saber: '#3b82f6', blurb: 'Nascida para empunhar o Sabre Negro e reunir clãs.' },
    ],
    trailer: 'aOC8E8z_ifw',
  },
]

export const navItems: NavItem[] = eras.map(e => ({ label: e.name, href: `#${e.id}` }))

export const credits: CreditItem[] = [
  { icon: FaYoutube, label: 'Trailers: Star Wars (YouTube)', href: 'https://www.youtube.com/@StarWars' },
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/CleissonV' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/cleisson-vilela' },
  { icon: SiVercel, label: 'Deploy / Vercel', href: 'https://vercel.com' },
]
