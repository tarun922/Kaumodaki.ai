import { Zap, Languages, FileCode2, Brain, Library, Mic, MousePointerClick, FileText, Palette, Puzzle, BadgeCheck, ShieldCheck } from 'lucide-react'
export const FEATURES = [
  { icon: Zap, wide: true, title: 'Built for free models', text: 'Key rotation and automatic fallback when a free tier runs out. Works with OpenRouter, Gemini, Groq, Ollama and a free Kaggle GPU, and just as well with Claude or GPT.' },
  { icon: Languages, title: 'Understands Hinglish', text: 'Say "haan" or "kar do" and it switches to Agent mode and does the job it offered.' },
  { icon: FileCode2, title: 'Outline-first editing', text: 'It reads a symbol, not a whole file, so edits on big files land on real code.' },
  { icon: Brain, title: 'Memory that learns', text: 'Recalls what matters per message. See it with /memory, remove it with /unlearn.' },
  { icon: Library, title: 'Skills library', text: 'Thousands of SKILL.md playbooks, matched to your task automatically.' },
  { icon: Mic, wide: true, title: 'Voice, offline wake word', text: 'Talk to it with a mic button or a hands-free wake word that runs offline on your machine. Nothing is sent anywhere until you say it, and audio is never stored.' },
  { icon: MousePointerClick, title: 'Computer control, opt-in', text: 'Off by default and behind your own password. Only three actions: search, open a URL, open an app.' },
  { icon: FileText, title: 'Real office files', text: 'Writes and previews PDF, Word, Excel and PowerPoint files.' },
  { icon: Palette, wide: true, title: 'Make it yours', text: 'Design a personality with name, tone, language and sliders, and share it. Nine themes from Midnight and OLED to Daylight and Paper, plus accent, blur and spacing.' },
  { icon: Puzzle, title: 'Plugins with a SDK', text: 'Add tools, providers, panels, themes and custom screens. Each stays off until you approve it.' },
  { icon: BadgeCheck, title: 'No fake "done"', text: 'It must read a file before editing it, and claimed files are checked to exist.' },
  { icon: ShieldCheck, wide: true, title: 'Crash-safe', text: 'Atomic writes and a run journal. Power cut mid-task? Resume or discard with one click, your project intact.' },
]
export const CHIPS_A = ['157 built-in tools','pnpm-first terminal','Git save points','Timeline and undo','Quick open','Find in files','Prettier formatting','Open VSX themes','Language servers','Past chats','/remember notes','Architect mode','Study mode','Ask mode']
export const CHIPS_B = ['Scout agent','Pathfinder agent','Reviewer agent','Committer agent','Decider model','Encrypted keys','Command guard','Link safety','Key rotation','Ollama support','Kaggle cloud model','16 mood faces','Reaction GIFs','Windows, macOS, Linux']
