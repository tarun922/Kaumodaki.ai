# Kaumodaki.ai website (build notes)

> This file is about the **website** only. The project README for the repo root is `README.md` in the readme kit.

React + Vite + lucide-react. Every section is its own small file. Pre-rendered at build time, so search engines get real HTML for every page.

    src/components/  one file per section (Hero, Features, Tour, DemoPlayground, ...)
    src/docs/        one file per documentation page
    src/data/        copy, repo URL, launch date, site URL and base path (edit site.js)
    src/seo.js       title, description and structured data for every page
    scripts/prerender.mjs  writes the HTML, sitemap.xml, 404.html and llms.txt

Run: `npm install && npm run dev` (open http://localhost:5173/Kaumodaki.ai/) · Build: `npm run build` (output in `dist/`) · Check the build: `npm run preview`

## Deploy on GitHub Pages
The repo is `tarun922/Kaumodaki.ai`, so the site lives at **https://tarun922.github.io/Kaumodaki.ai/** (a sub-path).

1. Put these files at the root of the repo and push to `main`.
   If the app source is in the same repo, keep the site in a `website/` folder instead. Then in `.github/workflows/deploy.yml` add `defaults: { run: { working-directory: website } }` under the `build` job and change the upload path to `website/dist`.
2. Settings, Pages, Source: **GitHub Actions**. The Deploy workflow runs on every push.
3. Open the URL above after the first run turns green.

If you rename the repo, change two things: the `base` default in `vite.config.js` and the fallback in `SITE_URL` in `src/data/site.js` (or set `SITE_BASE` and `VITE_SITE_URL` in the workflow).
Later moving to your own domain? Build with `SITE_BASE=/` and `VITE_SITE_URL=https://yourdomain`.

## After it is live (do this once)
- Google Search Console: add a **URL prefix** property `https://tarun922.github.io/Kaumodaki.ai/`. Verify with the HTML file method: download the file Google gives you, put it in `public/`, push, then press Verify. Submit `https://tarun922.github.io/Kaumodaki.ai/sitemap.xml`, then use URL Inspection on the home page and request indexing.
- Bing Webmaster Tools: add the same URL (it can import from Search Console).
- `public/robots.txt` is harmless but crawlers only read robots.txt at the host root, which a project site does not control. The sitemap submission above is what matters.
- A workflow run is scheduled for launch time (00:00 IST, 15 Dec 2026) so the pages flip from "launching soon" to "live". You can also run it by hand: Actions, Deploy, Run workflow.

## License
BSD 3-Clause. See `LICENSE`.
