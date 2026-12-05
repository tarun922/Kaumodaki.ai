import { SlidersHorizontal } from 'lucide-react'

export default { id: 'config', title: 'Configuration', icon: SlidersHorizontal,
  summary: 'Where settings live, which one wins, and the options worth knowing.',
  blocks: [
    { t: 'table', head: ['Where', 'Scope', 'For'], rows: [
      ['`default.config.json`', 'Shipped defaults', 'Never edit. It is the fallback'],
      ['`config.json` in the app data folder', 'Per user', 'Providers, keys, memory, git, terminal, search, `agent` block. Edited by Settings'],
      ['`<project>/.buddy.conf.yml`', 'Per project', '`lint-cmd`, `test-cmd`, `auto-lint`, `auto-test`, `map-tokens`, models'],
      ['`<project>/.buddy/policy.json`', 'Per project', 'Security policy: mode, package allow and block lists, allowed commands'],
    ] },
    { t: 'p', x: 'Later ones win for the keys they cover. Hand-written files are never rewritten, unknown keys are ignored, and a wrong type falls back to the default. `/conf init` creates a project file.' },
    { t: 'h', x: 'Handy switches' },
    { t: 'code', lang: 'json', x: '{ "workspace": { "isolate": false } }       // work directly, no safe copy\n{ "stream": false }                        // no word-by-word answers\n{ "terminal": { "isolate": false } }       // turn off the isolated terminal\n{ "terminal": { "packageManager": "npm" } } // opt out of pnpm-first\n{ "agent": { "askFirst": false } }          // no questions before big tasks\n{ "agent": { "max_context_tokens": 64000 } } // override the context budget' },
    { t: 'h', x: 'Where things are stored' },
    { t: 'table', head: ['What', 'Where'], rows: [
      ['API keys', '`<userData>/buddy/keys.json`, encrypted with the OS keychain when available. Never inside a project'],
      ['Provider config, global personality', '`<userData>/buddy/config.json` and `persona.json`'],
      ['Memory, plans, TODOs, index, project personality', '`<project>/.buddy/`'],
      ['Chats', '`<project>/.buddy/chats/`'],
    ] },
    { t: 'note', kind: 'tip', x: 'Full reference, including the `agent` block for big projects, is in `CONFIGURATION.md` in the repository.' },
  ] }
