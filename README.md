# Pablo MG Dev

Personal developer lab — a static site for projects, experiments and building in public.

## Stack

- Astro 7 (static output)
- TypeScript (strict)
- Tailwind CSS 4 (`@tailwindcss/vite`)
- pnpm

## Commands

```bash
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm preview
```

## Content

- Site copy & social links: `src/data/site.ts`
- Projects & labs: `src/data/projects.ts`

To show the X link, set `site.social.x` in `src/data/site.ts`.

To attach a real screenshot later, set `image: '/images/projects/your-file.webp'` on a project and place the file under `public/images/projects/`.

## Notes

- No production domain configured yet — canonical / OG image absolute URLs stay unset until `site.canonicalUrl` is filled.
- No remote deploy or GitHub connection is set up in this scaffold.
