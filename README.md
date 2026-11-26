# Pablo MG Dev

**Personal Developer Lab** — A space to showcase projects, explore ideas, experiment with new technologies, and build in public.

A curated collection of side projects, technical experiments, and things I'm building while exploring the intersection of software development, AI, and technology.

## 🛠️ Tech Stack

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

- **Framework:** Astro 7 — Static Site Generation
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4
- **Build tooling:** Vite
- **Package manager:** pnpm

## ✨ Features

- **Project Showcase:** A curated overview of personal projects and side projects.
- **Experiments & Labs:** A space for prototypes, technical explorations, and ideas.
- **Project Data Management:** Centralized content through TypeScript data files.
- **Responsive Design:** Optimized for different screen sizes.
- **Performance-focused:** Static generation with Astro.

## 🚀 Getting Started

### Requirements

- Node.js
- pnpm

### Installation

```bash
git clone https://github.com/pablomg-dev/projects-me.git
cd projects-me
pnpm install
```

### Development

```bash
pnpm dev
```

The development server will be available at `http://localhost:4321`.

### Available Commands

| Command | Description |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the development server |
| `pnpm check` | Run Astro and TypeScript checks |
| `pnpm build` | Build the production site |
| `pnpm preview` | Preview the production build locally |

## 📂 Project Structure

```text
src/
├── data/
│   ├── site.ts       # Site content and social links
│   └── projects.ts   # Projects and experiments
└── ...

public/
└── images/
    └── projects/     # Project screenshots and assets
```

## 📝 Content Management

Most of the site's content is managed through centralized TypeScript files:

- **Site information & social links:** `src/data/site.ts`
- **Projects & experiments:** `src/data/projects.ts`

To display the X profile link, configure `site.social.x` in `src/data/site.ts`.

### Adding Project Screenshots

To attach a screenshot to a project:

1. Place the image inside `public/images/projects/`.
2. Set the corresponding project `image` property:

```ts
image: '/images/projects/your-file.webp'
```

## 🌐 Deployment & Configuration

The project is configured for static output.

No production canonical URL is configured yet. Absolute canonical and Open Graph image URLs will remain unset until `site.canonicalUrl` is configured.

No remote deployment or GitHub integration is configured in this scaffold.

---

**Built by Pablo MG Dev** · Exploring, building, and learning in public.
