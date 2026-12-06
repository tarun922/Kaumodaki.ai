import { Cpu } from 'lucide-react'

export default { id: 'models', title: 'Models and keys', icon: Cpu,
  summary: 'Free first, premium welcome. Add keys, let it rotate between them, or run a model yourself.',
  blocks: [
    { t: 'note', kind: 'tip', x: 'Looking for exact steps per provider? See the Provider setup page.' },
    { t: 'table', head: ['Option', 'Cost', 'Best for'], rows: [
      ['OpenRouter, Mistral, Gemini, Cerebras, Groq, NIM', 'Free tiers', 'Getting started fast'],
      ['Ollama', 'Free, runs on your PC', 'Full privacy, offline'],
      ['Kaggle notebook (recommended cloud option)', 'Free GPU', 'A big open model with no GPU of your own. Private by default, wiped when the session ends'],
      ['Colab notebook', 'Free GPU', 'Works too, but tied to your Google account'],
      ['Claude, OpenAI', 'Paid', 'The hardest tasks'],
    ] },
    { t: 'h', x: 'Add a key' },
    { t: 'steps', items: [
      ['Open Settings, then Models', 'Pick a provider.'],
      ['Paste the key', 'Keys are encrypted at rest, using the OS keychain when available, and are never shown back in the UI.'],
      ['Add more if you have them', 'Several keys for one provider take turns.'],
    ] },
    { t: 'h', x: 'Rotation and fallback' },
    { t: 'p', x: 'If a key is refused (429 rate limit, 402 no credit, 401 or 403 bad key, 529 overloaded), the next key for that provider is tried, and only then the next provider. A rate-limited key rests for 60 seconds, a no-credit or bad key for 30 minutes, then it comes back automatically.' },
    { t: 'h', x: 'Free cloud GPU on Kaggle' },
    { t: 'steps', items: [
      ['Open the notebook', 'Open `buddy/buddy.ipynb` on Kaggle.'],
      ['Run all cells', 'It starts a coding model and prints one connect code.'],
      ['Paste the code', 'Settings, then Cloud model. It becomes the first provider tried.'],
    ] },
    { t: 'p', x: 'The tunnel link changes every session, so paste a new code each time. The Test button tells you if the notebook stopped, the key is wrong, or the model errored.' },
    { t: 'h', x: 'Other providers' },
    { t: 'list', items: [
      'Ollama needs no key. Point it at your local server.',
      'Claude and OpenAI are in Settings, Models.',
      'Proxy: paste a URL and key, pick or type a model id. Auto-detect handles OpenAI-style and Anthropic-style endpoints. Test makes one tiny real request.',
      'Micro agents can each use their own model. See the Micro agents page.',
    ] },
    { t: 'note', kind: 'warn', x: 'Your chat, file contents and tool results go to whichever provider you configured. Do not point Kaumodaki at folders you would not paste into that provider.' },
  ] }
