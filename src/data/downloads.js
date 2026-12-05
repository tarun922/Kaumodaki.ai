import { Monitor, Apple, Terminal } from 'lucide-react'
export const DOWNLOADS = [
  { icon: Monitor, os: 'Windows', files: 'Installer (.exe) · portable .exe', note: 'Unsigned for now: if SmartScreen warns, choose More info, then Run anyway.' },
  { icon: Apple, os: 'macOS', files: 'Apple Silicon and Intel (.dmg)', note: 'Unsigned: on first launch, right-click and choose Open.' },
  { icon: Terminal, os: 'Linux', files: 'AppImage · .deb · .rpm · .pacman · .tar.gz', note: 'Every release ships SHA256SUMS.txt so you can verify the download.' },
]
