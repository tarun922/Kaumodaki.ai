import { Mic } from 'lucide-react'

export default { id: 'voice', title: 'Voice and computer control', icon: Mic,
  summary: 'Both are off by default. Anything that touches your real computer needs your own password.',
  blocks: [
    { t: 'h', x: 'Mic button' },
    { t: 'p', x: 'The mic in the chat records a short clip and turns it into text through Groq free tier or OpenAI (Settings, Voice). The text only fills the message box. You press send. Set your language there (English, Hindi or auto).' },
    { t: 'h', x: 'Hands-free wake word' },
    { t: 'steps', items: [
      ['Download the offline model once', 'Settings, Voice. About 40 MB. If you already have it, choose I already have it.'],
      ['Add a Groq or OpenAI key', 'Used only to turn your spoken command into text.'],
      ['Tick Listen for the wake phrase', 'It works with only the bubble showing. A dot shows the mic is on.'],
    ] },
    { t: 'p', x: 'The wake word runs on your computer only. No audio leaves the machine until you say the phrase. Then it records one command, shows what it heard, and sends it after a 3-second countdown you can cancel. Audio is never stored.' },
    { t: 'h', x: 'Computer control' },
    { t: 'p', x: 'Off until you set a password in Settings, Computer control. It can do three things only: a web search, open an http(s) URL, open an app.' },
    { t: 'list', items: [
      'Every action shows exactly what will happen and asks for the password. It stays unlocked for 1 to 60 minutes. Lock now works any time.',
      'The password is typed only in a private dialog, never in the chat, never seen by the AI or a web page. It is stored as a salted scrypt hash. Five wrong tries lock it with growing delays.',
      'No shell, no typing into other programs, no file access. Local addresses, `file:` and `javascript:` URLs, and shells and admin tools are refused.',
      'At most 10 actions a minute, all logged to `desktop-audit.log`.',
    ] },
    { t: 'note', kind: 'tip', x: 'A voice command can never enter the password. You always type it yourself.' },
  ] }
