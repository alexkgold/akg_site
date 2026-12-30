# alexkgold.space

My personal site, built with [Astro](https://astro.build/). Pushing to `main` builds and deploys it to GitHub Pages.

## Run it locally

Needs the Node version in `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

`npm run build` checks the content and writes the site to `dist/`.

## Edit it

- **Talks:** add an entry to `src/data/talks.yaml`.
- **Writing:** add `src/content/writing/posts/<name>/index.md`. The path is the URL. Set `archived: true` to move a post to the archive.
- **Bio and job history:** `src/pages/index.astro` and `src/pages/about.astro`.
- **Profile links:** `src/site.ts`.

GitHub Pages must have **Settings > Pages > Source** set to **GitHub Actions**.
