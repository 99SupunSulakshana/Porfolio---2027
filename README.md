# Supun Sulakshana — Portfolio

The personal portfolio website of **Supun Sulakshana**, a Senior Mobile Software Engineer and Android Team Lead at Treinetic. It covers my experience, production apps, technical skills and certifications.

Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**, and deployed on **Netlify**.

## Features

- **Dark mode by default** with a light-mode toggle. Your choice is remembered, and the page never flashes the wrong theme on load.
- **Interactive terminal card** in the hero showing `whoami`, `stack` and `impact`.
- **Filterable project grid** (Native Android, Cross-Platform / iOS, Backend / Cloud), with a case-study pop-up for each project.
- **Experience timeline, skills matrix, certifications and education.**
- **Contact section** with a copy-email button and a form that opens the visitor's email app, so there's no backend to run.
- **Responsive** layout with a mobile menu, scroll-reveal animations that respect *reduced motion*, keyboard focus states and a skip-to-content link.
- **SEO:** Open Graph and Twitter metadata plus schema.org `Person` structured data.
- **Fully static:** the page is pre-rendered at build time, and fonts are bundled locally, so builds never need to reach Google Fonts.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, CSS variables for theming |
| Fonts | Plus Jakarta Sans, JetBrains Mono (self-hosted via `next/font/local`) |
| Hosting | Netlify |

## Getting started

You need **Node.js 20.9 or later**.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Editing content

All the text on the site (profile, metrics, experience, projects, skills, certifications and articles) lives in one file:

```
src/data/portfolio.ts
```

Edit it and the page updates. You don't need to touch any components. Two optional parts show up automatically once they have data:

- **Medium link:** set `profile.links.medium`, and the Medium icons appear.
- **Technical articles:** add entries to `articles`, and a "Technical writing" section appears under Certifications.

To update the downloadable CV, replace `public/Supun-Sulakshana-Resume.pdf`, keeping the same file name.

## Project structure

```
src/
├── app/
│   ├── fonts/          # Self-hosted variable fonts
│   ├── globals.css     # Theme colours (dark/light), animations
│   ├── layout.tsx      # Fonts, SEO metadata, theme script
│   └── page.tsx        # Assembles the page sections
├── components/
│   ├── Navbar.tsx      # Sticky nav, mobile menu, theme toggle
│   ├── Hero.tsx        # Hero and interactive terminal card
│   ├── Sections.tsx    # Metrics, About, Experience, Skills, Certifications
│   ├── Projects.tsx    # Filterable grid and case-study pop-up
│   ├── Contact.tsx     # Contact section and footer
│   ├── Icons.tsx       # Inline SVG icons
│   └── ui.tsx          # Shared pieces: Reveal, Section, Pill
└── data/
    └── portfolio.ts    # All site content
public/
└── Supun-Sulakshana-Resume.pdf
```

## Deployment

The site deploys to Netlify from this repository. `netlify.toml` sets the build command (`npm run build`), the Node.js version (22) and some basic security settings. Netlify detects Next.js automatically, so every push to `main` triggers a new deploy.

## Contact

- LinkedIn: [supun-sulakshana99](https://www.linkedin.com/in/supun-sulakshana99)
- GitHub: [99SupunSulakshana](https://github.com/99SupunSulakshana)
- Email: [supunsulak20@gmail.com](mailto:supunsulak20@gmail.com)

## License

© Supun Sulakshana. All rights reserved. The code is shared for reference. Please don't reuse the personal content (text, CV and project details) as your own.
