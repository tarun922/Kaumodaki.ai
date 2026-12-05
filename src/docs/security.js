import { Lock } from 'lucide-react'

export default { id: 'security', title: 'Safety model', icon: Lock,
  summary: 'What it protects, and where it honestly does not.',
  blocks: [
    { t: 'list', items: [
      'Your project is never edited directly. It works in a private clone, and you apply explicitly.',
      'File tools are limited to the open project folder. Paths outside it, including through symlinks, are refused.',
      'Tools never build shell strings from model text, so something like `$(cmd)` is never executed.',
      'The terminal is isolated. `sudo` and system installs are refused. Dangerous commands ask first, catastrophic ones are blocked.',
      'Keys are encrypted at rest and never shown back. Secret-looking variables such as `*_KEY` and `*_TOKEN` are stripped from commands the agent runs.',
      'Computer control is off by default and gated by your own password.',
      'Voice is opt-in, and the wake word runs offline.',
      'Plugins start disabled and are approved permission by permission.',
    ] },
    { t: 'note', kind: 'warn', x: 'The command classifier is a tripwire, not a sandbox. Code the model writes still runs with your permissions. Treat Agent mode like giving a junior developer shell access to that project, and review the diff before you apply it.' },
    { t: 'p', x: 'Found a vulnerability? Please read `SECURITY.md` in the repository and report it privately.' },
  ] }
