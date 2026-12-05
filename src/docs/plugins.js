import { Puzzle } from 'lucide-react'

export default { id: 'plugins', title: 'Plugins', icon: Puzzle,
  summary: 'Extend Kaumodaki with tools, providers, panels, themes and custom screens.',
  blocks: [
    { t: 'steps', items: [
      ['Add the plugin', 'Drop its folder into `buddysap/plugins/`.'],
      ['Open the Plugins tab', 'It appears there, switched off.'],
      ['Approve permissions', 'Every plugin stays off until you approve what it may do, one permission at a time.'],
    ] },
    { t: 'p', x: 'Plugins can add tools, AI providers, panels, themes and custom screens through a real SDK. The writing guide is `buddysap/README.md` in the repository.' },
    { t: 'note', kind: 'warn', x: 'Only enable plugins from people you trust, and read the permissions before approving.' },
  ] }
