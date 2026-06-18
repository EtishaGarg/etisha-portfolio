# Etisha Garg Portfolio

Static Astro portfolio built with TypeScript, Tailwind CSS, and validated content from the approved
`content/` package.

## Local development

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:4321` by default.

## Quality checks

```sh
npm run format:check
npm run lint
npm run check
npm test
npm run build
```

## Production URL

The canonical URL and sitemap default to `https://etishagarg.com`. Set `SITE_URL` at build time if
the final production domain differs:

```sh
SITE_URL=https://portfolio.example npm run build
```

## Content boundaries

- `content/site-copy.md` and `content/work-items.json` are approved source inputs and should not be
  overwritten.
- Work data is parsed and validated in `src/data/work.ts`.
- Verified stats are optional, require `capturedAt`, and are accepted only for launch or social
  content entries.
- Launch posts sharing a `relatedGroupId` are presented together.
- All work links point to approved external sources; there are no internal case-study routes.
