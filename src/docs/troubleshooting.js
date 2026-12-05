import { LifeBuoy } from 'lucide-react'

export default { id: 'troubleshooting', title: 'Troubleshooting', icon: LifeBuoy,
  summary: 'Fixes for the problems people hit most.',
  blocks: [
    { t: 'table', head: ['Problem', 'Fix'], rows: [
      ['Windows says the app is unsafe', 'It is unsigned for now. Choose More info, then Run anyway.'],
      ['macOS will not open it', 'Right-click the app and choose Open the first time.'],
      ['Agent does nothing', 'Check the power switch in Studio. Off means it sleeps.'],
      ['Every request fails', 'Open Settings, Models, and use Test. A refused key rests for a while, then returns.'],
      ['Voice hears Thank you on silence', 'Set your language in Settings, Voice. Clips with no speech are never sent.'],
      ['Wake-word model will not download', 'It retries from several sources. Download the file yourself and choose I already have it.'],
    ] },
    { t: 'h', x: 'Linux and tiling window managers' },
    { t: 'p', x: 'The bubble is a frameless, transparent, always-on-top window, so tiling compositors need a hint. If it is blank or only a small box shows:' },
    { t: 'code', lang: 'bash', x: 'npm run build && npx electron . --ozone-platform=x11      # XWayland\nnpx electron . --ozone-platform-hint=auto --no-sandbox     # native Wayland' },
    { t: 'p', x: 'Hyprland rules (find the class with `hyprctl clients`):' },
    { t: 'code', lang: 'ini', x: 'windowrule = float on, match:class ^(Buddy|electron)$\nwindowrule = pin on,   match:class ^(Buddy|electron)$' },
    { t: 'h', x: 'The Electron download fails' },
    { t: 'code', lang: 'bash', x: 'npm install --ignore-scripts\nV=33.4.11   # the Electron 33 patch release you want\nmkdir -p node_modules/electron/dist\ncurl -L -o /tmp/electron.zip "https://github.com/electron/electron/releases/download/v$V/electron-v$V-linux-x64.zip"\nunzip -o /tmp/electron.zip -d node_modules/electron/dist\nprintf electron > node_modules/electron/path.txt\nchmod +x node_modules/electron/dist/electron' },
    { t: 'p', x: 'With pnpm, run `pnpm approve-builds` and allow `electron`. On fish shell, `nvm` is bash-only, so use `fnm` or `nvm.fish`.' },
  ] }
