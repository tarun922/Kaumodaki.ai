# Kaumodaki.ai website
React + Vite + lucide-react. Every section is its own small file.

    src/components/  one file per section (Hero, Modes, Agents, Safety, ...)
    src/data/        all copy + repo URL (edit site.js after renaming the repo)
    src/styles/      one CSS file per area

Run: `npm install && npm run dev` · Build: `npm run build`
Deploy: push to `main`; in repo Settings → Pages choose **GitHub Actions**.
Custom domain: add a `public/CNAME` file containing your domain.

## License
BSD 3-Clause. See `LICENSE`.
