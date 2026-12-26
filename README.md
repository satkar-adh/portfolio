# Satkar Adhikary: portfolio

A single static page built with Astro and Tailwind CSS, based on
[Astro Sphere](https://github.com/markhorn-dev/astro-sphere) by Mark Horn (MIT, see `LICENSE`).

| To change | Edit |
|---|---|
| Any text or link | `src/data/site.ts` |
| Images and video | `public/images`, `public/video` |
| The CV | `cv/Satkar_Adhikary_CV.tex`, then `npm run cv` (needs `tectonic`) |

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # type check and build into dist/
npm run check:links  # every local link in dist/ resolves
```

## Deploying

`.github/workflows/deploy.yml` builds every pull request, and publishes `main` to GitHub Pages.
In the GitHub repo, set **Settings → Pages → Source** to **GitHub Actions** once.

Live address: https://satkar-adh.github.io/portfolio/. The workflow passes the subfolder to the build, so
renaming the repo or adding a custom domain needs no code change.
