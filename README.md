# STAR WARS: ERAS

Uma viagem visual por quatro eras da galáxia — das Guerras Clônicas à Orla Exterior. Cada capítulo, a cor de um sabre.

🔗 **Demo:** https://site-starwars-eras.vercel.app

> ⚠️ **Fan project / uso editorial.** Star Wars, seus personagens, pôsteres e trailers são © Lucasfilm Ltd. / The Walt Disney Company. Este é um projeto de fã, sem fins comerciais e sem afiliação oficial. Todo o material de terceiros é creditado em seu uso.

## ✨ Sobre

Site de scrollytelling em página única que percorre quatro eras de Star Wars, cada uma com a cor de sabre que a define:

| # | Era | Sabre | Período |
|---|-----|-------|---------|
| I | A República | 🔵 Azul | 32 ABY — 19 ABY |
| II | O Império | 🔴 Vermelho | 19 ABY — 4 DBY |
| III | A Resistência | 🟣 Púrpura | 34 DBY — 35 DBY |
| IV | A Orla Exterior | 🟢 Verde | 9 DBY — Nova República |

Cada era traz lore, linha do tempo, citação, trailer oficial e cards das figuras-chave com retrato e ficha.

## 🎬 Destaques

- **Hero** com título no estilo da logo do filme (fonte *SF Distant Galaxy*) e animação de entrada
- **Opening crawl** em perspectiva CSS, igual à abertura dos filmes
- **Starfield** animado em `<canvas>`
- **Parallax** por era com nebulosas reais da NASA/Hubble como fundo
- **Cards de personagens** com retrato, sabre temático e dados (espécie, mundo natal, afiliação)
- **Trailers oficiais** em modal (embed YouTube)
- **Divisores de sabre** animados entre seções
- Totalmente **responsivo** e com barra de progresso de scroll

## 🛠️ Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (plugin `@tailwindcss/vite`)
- **Framer Motion 12** — parallax, scroll e modais
- **Canvas API** — starfield
- **react-icons**

## 🚀 Rodando localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run preview  # pré-visualiza o build
```

## 📁 Estrutura

```
src/
├── components/ui/    # StarCanvas, Nav, SaberDivider, CharacterCard
├── sections/         # Hero, OpeningCrawl, Eras, EraBlock, Footer
├── constants/        # data.ts — eras, personagens, créditos
├── types/            # interfaces TypeScript
└── index.css         # Tailwind + @font-face + animações
public/
├── posters/          # pôsteres oficiais por era
├── nebulae/          # nebulosas NASA/Hubble (domínio público)
├── characters/       # retratos dos personagens
└── fonts/            # SF Distant Galaxy
```

## 📝 Créditos de mídia

- **Pôsteres / personagens / trailers:** © Lucasfilm Ltd. / The Walt Disney Company
- **Nebulosas:** NASA / ESA / Hubble (domínio público)
- **Fonte do título:** SF Distant Galaxy (ShyFonts)

---

Feito por [Cleisson Vilela](https://github.com/CleissonV) · projeto de fã, com carinho pela galáxia muito, muito distante.
