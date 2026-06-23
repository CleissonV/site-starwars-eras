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
    tagline: 'O auge dos Jedi — e o sussurro dos Sith.',
    lore: [
      'Por mil gerações, a Ordem Jedi guardou a paz e a justiça na Velha República. Cavaleiros e Mestres treinados desde a infância empunhavam o sabre de luz como símbolo de uma fé inabalável na Força.',
      'Mas a galáxia apodrecia por dentro. Sistemas inteiros se separavam, o Senado afundava em corrupção, e um Lorde Sith — escondido à vista de todos — movia silenciosamente as peças de uma guerra que duraria três anos: as Guerras Clônicas.',
      'Quando o Chanceler Palpatine executou a Ordem 66, os próprios soldados clones voltaram-se contra seus generais Jedi. Em uma única noite, a Ordem caiu. O Escolhido, profetizado para trazer equilíbrio, tornou-se o instrumento de sua destruição.',
    ],
    events: [
      { year: '32 ABY', text: 'A invasão de Naboo expõe a ameaça Sith e revela o jovem Anakin Skywalker.' },
      { year: '22 ABY', text: 'A Batalha de Geonosis acende as Guerras Clônicas pela galáxia.' },
      { year: '19 ABY', text: 'A Ordem 66 é executada. Os Jedi são caçados até a quase extinção.' },
      { year: '19 ABY', text: 'Anakin cai em Mustafar e renasce sob a máscara de Darth Vader.' },
    ],
    quote: {
      text: 'O medo é o caminho para o lado sombrio. O medo leva à raiva, a raiva ao ódio, o ódio ao sofrimento.',
      author: 'Mestre Yoda',
    },
    characters: [
      { name: 'Obi-Wan Kenobi', role: 'Mestre Jedi', saber: '#3b82f6', species: 'Humano', homeworld: 'Stewjon', affiliation: 'Ordem Jedi', blurb: 'O Negociador. Guardião do código e mentor do Escolhido — leal até o fim, mesmo quando o fim parte seu coração.', quote: 'A Força estará com você. Sempre.' },
      { name: 'Anakin Skywalker', role: 'O Escolhido', saber: '#3b82f6', species: 'Humano', homeworld: 'Tatooine', affiliation: 'Ordem Jedi', blurb: 'Prodígio da Força nascido na escravidão. Poder imenso, medo maior ainda — destinado a trazer equilíbrio ou a quebrá-lo.', quote: 'Vou me tornar o Jedi mais poderoso de todos.' },
      { name: 'Mace Windu', role: 'Mestre do Conselho', saber: '#7c3aed', species: 'Humano', homeworld: 'Haruun Kal', affiliation: 'Conselho Jedi', blurb: 'A lâmina púrpura. O único a dominar a Vaapad, a forma de combate que dança na fronteira da escuridão.', quote: 'Esta festa acabou.' },
      { name: 'Yoda', role: 'Grão-Mestre', saber: '#22c55e', species: 'Desconhecida', homeworld: 'Desconhecido', affiliation: 'Ordem Jedi', blurb: 'Novecentos anos de sabedoria em menos de um metro. Quando tudo cai, é ele quem carrega a esperança ao exílio.', quote: 'Faça, ou não faça. Tentativa não há.' },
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
    tagline: 'Uma esperança acende-se na escuridão.',
    lore: [
      'Das cinzas da República ergueu-se o Império Galáctico. A Estrela da Morte, uma estação de batalha capaz de destruir planetas inteiros, tornou-se o símbolo de um governo que reinava pelo medo.',
      'Darth Vader caçava os últimos Jedi enquanto a Aliança Rebelde lutava para sobreviver. Mas em um planeta deserto esquecido, um fazendeiro chamado Luke encontraria um velho eremita — e o sabre de luz que pertencera a seu pai.',
      'A esperança se espalhou de mundo em mundo. E em Endor, pai e filho se encontraram uma última vez. O homem dentro da máquina, diante do filho que se recusou a odiá-lo, escolheu a luz. O Império caiu junto com seu Imperador.',
    ],
    events: [
      { year: '0 DBY', text: 'A Estrela da Morte destrói Alderaan. Luke a destrói na Batalha de Yavin.' },
      { year: '3 DBY', text: 'O Império contra-ataca em Hoth. Vader revela a Luke: "Eu sou seu pai".' },
      { year: '4 DBY', text: 'Batalha de Endor. Vader se redime, destrói o Imperador e o Império rui.' },
    ],
    quote: {
      text: 'Que a Força esteja com você.',
      author: 'Aliança Rebelde',
    },
    characters: [
      { name: 'Darth Vader', role: 'Lorde Sith', saber: '#ef4444', species: 'Humano (ciborgue)', homeworld: 'Tatooine', affiliation: 'Império Galáctico', blurb: 'Mais máquina do que homem, mais lenda do que ambos. O punho de ferro do Imperador — e, no fundo da máscara, um pai esquecido.', quote: 'Eu sou seu pai.' },
      { name: 'Luke Skywalker', role: 'O Último Jedi', saber: '#22c55e', species: 'Humano', homeworld: 'Tatooine', affiliation: 'Aliança Rebelde', blurb: 'Um fazendeiro que olhou para os dois sóis e sonhou com mais. Tornou-se a esperança de toda a galáxia.', quote: 'Eu sou um Jedi, como meu pai antes de mim.' },
      { name: 'Leia Organa', role: 'Princesa & Líder', saber: '#e5e7eb', species: 'Humana', homeworld: 'Alderaan', affiliation: 'Aliança Rebelde', blurb: 'A alma inflexível da Rebelião. Perdeu um planeta inteiro e mesmo assim nunca perdeu a vontade de lutar.', quote: 'Ajude-me, Obi-Wan Kenobi. Você é minha única esperança.' },
      { name: 'Han Solo', role: 'Contrabandista', saber: '#e5e7eb', species: 'Humano', homeworld: 'Corellia', affiliation: 'Aliança Rebelde', blurb: 'O malandro do Millennium Falcon. Atira primeiro, finge não se importar — e mesmo assim sempre volta pelos amigos.', quote: 'Eu sei.' },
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
    tagline: 'O despertar de uma nova força.',
    lore: [
      'Trinta anos após Endor, as cinzas do Império deram origem à Primeira Ordem. A Nova República, complacente e dividida, não viu o perigo crescer nas regiões desconhecidas da galáxia.',
      'Uma sucateira de Jakku, abandonada ainda criança, descobriu que a Força corria em suas veias. Do outro lado da linha, o neto de Vader — dilacerado entre a luz e a escuridão — comandava os Cavaleiros de Ren.',
      'Em Exegol, o mal que sempre esteve por trás de tudo retornou das sombras. Rey enfrentou o próprio sangue e a própria escuridão, e diante de toda uma galáxia que se ergueu, escolheu para si um único nome: Skywalker.',
    ],
    events: [
      { year: '34 DBY', text: 'A Primeira Ordem destrói o sistema Hosnian. Rey desperta para a Força.' },
      { year: '34 DBY', text: 'Batalha de Crait. A Resistência é reduzida a um punhado de heróis.' },
      { year: '35 DBY', text: 'Batalha de Exegol. Rey derrota o Imperador renascido e encerra a saga Skywalker.' },
    ],
    quote: {
      text: 'O povo comum, erguendo-se contra a tirania — é assim que nós vencemos.',
      author: 'A Resistência',
    },
    characters: [
      { name: 'Rey', role: 'A Última Esperança', saber: '#fbbf24', species: 'Humana', homeworld: 'Jakku', affiliation: 'Resistência', blurb: 'Ninguém vinda de lugar nenhum, que se tornou tudo. Carregou em si a luz de mil gerações de Jedi.', quote: 'Eu sou todos os Jedi.' },
      { name: 'Kylo Ren', role: 'Líder Supremo', saber: '#ef4444', species: 'Humano', homeworld: 'Chandrila', affiliation: 'Primeira Ordem', blurb: 'Neto de Vader, dilacerado entre dois mundos. Quis queimar o passado — até descobrir o que sobrava dele.', quote: 'Deixe o passado morrer.' },
      { name: 'Finn', role: 'Ex-Stormtrooper', saber: '#e5e7eb', species: 'Humano', homeworld: 'Desconhecido', affiliation: 'Resistência', blurb: 'Criado para ser uma arma sem nome. Largou o capacete, encontrou uma causa — e, talvez, a própria Força.', quote: 'Eu fugi da Primeira Ordem. Sou um homem livre.' },
      { name: 'Poe Dameron', role: 'Melhor Piloto da Frota', saber: '#f97316', species: 'Humano', homeworld: 'Yavin 4', affiliation: 'Resistência', blurb: 'Imprudente, leal e o melhor atrás de um manche que a Resistência já teve. Aprendeu, com o tempo, a também liderar.', quote: 'Sou o Poe Dameron. Sou da Resistência.' },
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
    tagline: 'Nas franjas da galáxia, nascem novas lendas.',
    lore: [
      'Nos confins da Orla Exterior, onde a Nova República mal consegue alcançar, a lei é escrita por caçadores de recompensas e senhores do crime. É uma terra de poeira, beskar e segredos antigos.',
      'Um mandaloriano solitário aceitou um contrato e encontrou seu alvo: uma criança de cinquenta anos, sensível à Força, da mesma espécie misteriosa de um antigo Grão-Mestre Jedi. Para protegê-la, ele quebrou o único código que conhecia.',
      'Entre velhos heróis das Guerras Clônicas e a promessa de reerguer Mandalore de suas cinzas, uma nova era de histórias começa — uma era onde "o Caminho" ainda significa alguma coisa.',
    ],
    events: [
      { year: '9 DBY', text: 'Din Djarin resgata a Criança e desafia os remanescentes imperiais.' },
      { year: '9 DBY', text: 'Ahsoka Tano revela o nome da Criança: Grogu.' },
      { year: '9 DBY', text: 'Din empunha o Sabre Negro — e o futuro de Mandalore se reacende.' },
    ],
    quote: {
      text: 'Este é o Caminho.',
      author: 'Credo Mandaloriano',
    },
    characters: [
      { name: 'Din Djarin', role: 'O Mandaloriano', saber: '#9ca3af', species: 'Humano', homeworld: 'Desconhecido', affiliation: 'Mandalorianos', blurb: 'Armadura de beskar, código de ferro, rosto que ninguém vê. Um caçador solitário que encontrou algo por que vale a pena baixar a guarda.', quote: 'Este é o Caminho.' },
      { name: 'Grogu', role: 'A Criança', saber: '#22c55e', species: 'Desconhecida', homeworld: 'Desconhecido', affiliation: 'Neutro', blurb: 'Cinquenta anos de idade, sensível à Força e absolutamente irresistível. Sobrevivente da queda da Ordem, agora aprendiz de um novo tipo de pai.', quote: 'A Força é pequena nele — mas profunda.' },
      { name: 'Ahsoka Tano', role: 'Jedi Renegada', saber: '#e5e7eb', species: 'Togruta', homeworld: 'Shili', affiliation: 'Ex-Ordem Jedi', blurb: 'Aprendiz de Anakin que deixou a Ordem antes da queda. Saiu dos Jedi, mas nunca da luz — empunha duas lâminas brancas.', quote: 'Eu não sou Jedi.' },
      { name: 'Bo-Katan Kryze', role: 'Herdeira de Mandalore', saber: '#3b82f6', species: 'Humana', homeworld: 'Mandalore', affiliation: 'Mandalorianos', blurb: 'Nascida para reunir os clãs e empunhar o Sabre Negro. Guerreira de sangue real, lutando para reerguer um povo disperso.', quote: 'Mandalore pertence ao seu povo.' },
    ],
    trailer: 'aOC8E8z_ifw',
  },
]

export const navItems: NavItem[] = eras.map(e => ({ label: e.name, href: `#${e.id}` }))

export const crawlLines: string[] = [
  'Há gerações, a galáxia conhece a guerra eterna entre a luz e a escuridão.',
  'De cada lâmina acesa nasce uma cor, e de cada cor, uma era — a azul dos guardiões, a vermelha dos tiranos, a púrpura dos rebeldes e a verde dos errantes.',
  'Role pela escuridão do espaço e atravesse quatro capítulos desta saga, onde heróis caem, impérios ruem e a esperança, teimosa, sempre renasce…',
]

export const credits: CreditItem[] = [
  { icon: FaYoutube, label: 'Trailers: Star Wars (YouTube)', href: 'https://www.youtube.com/@StarWars' },
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/CleissonV' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/cleisson-vilela' },
  { icon: SiVercel, label: 'Deploy / Vercel', href: 'https://vercel.com' },
]
