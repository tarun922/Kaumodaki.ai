import { Rocket } from 'lucide-react'
import { REPO_URL } from '../data/site.js'

export default { id: 'getting-started', title: 'Getting started', icon: Rocket,
  summary: 'Install Kaumodaki, point it at a project and send your first message in about five minutes.',
  blocks: [
    { t: 'note', kind: 'info', x: "Kaumodaki launches on 15 December 2026. Until then you can run it from source. A few internal names (the `buddy` branch, the `.buddy/` folder and the Ok Buddy wake phrase) still use the old name and change with the rename." },
    { t: 'h', x: 'What you need' },
    { t: 'list', items: ['Node.js 20 or newer (22 recommended) and Git, only if you build from source', 'Windows, macOS or Linux', 'One API key (a free one is fine), or Ollama running locally with no key'] },
    { t: 'h', x: 'Install from a release' },
    { t: 'table', head: ['System', 'File', 'How'], rows: [
      ['Windows', 'installer `.exe` or portable `.exe`', 'If SmartScreen warns: More info, then Run anyway (unsigned for now)'],
      ['macOS', '`.dmg` (Apple Silicon or Intel)', 'First launch: right-click, then Open (unsigned for now)'],
      ['Any Linux', '`.AppImage`', '`chmod +x ./<file>.AppImage && ./<file>.AppImage`'],
      ['Debian, Ubuntu, Mint', '`.deb`', '`sudo apt install ./<file>.deb`'],
      ['Fedora, RHEL, openSUSE', '`.rpm`', '`sudo dnf install ./<file>.rpm`'],
      ['Arch, Manjaro', '`.pacman`', '`sudo pacman -U <file>.pacman`'],
      ['Any Linux', '`.tar.gz`', 'Extract and run `./buddy`'],
    ] },
    { t: 'p', x: 'Every release also has `SHA256SUMS.txt`. To check your download:' },
    { t: 'code', lang: 'bash', x: 'sha256sum -c SHA256SUMS.txt --ignore-missing' },
    { t: 'h', x: 'Run from source' },
    { t: 'code', lang: 'bash', x: `git clone ${REPO_URL}.git\ncd Kaumodaki.ai\nnpm install              # or: pnpm install\nnpm run setup:skills     # optional: clones the skills library\nnpm run dev              # Vite + Electron with hot reload\n# or\nnpm start                # build the UI, then run Electron` },
    { t: 'h', x: 'First run' },
    { t: 'steps', items: [
      ['Open the bubble', 'Click it or press `Ctrl/Cmd + Shift + Space`. Drag it anywhere; it remembers its spot.'],
      ['Choose a folder', 'Pick the project you want help with.'],
      ['Add one key', 'Settings, then Models. Paste a key. A free one is enough to start.'],
      ['Type what you want', 'Ask a question, or switch to Agent mode and give it a job. `Esc` tucks the bubble away.'],
    ] },
    { t: 'note', kind: 'tip', x: 'No key yet? Free ones are available from OpenRouter, Mistral, Gemini and Cerebras. Or run Ollama locally and skip keys entirely.' },
  ] }
