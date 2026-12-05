import { SquareTerminal } from 'lucide-react'

export default { id: 'terminal', title: 'Terminal', icon: SquareTerminal,
  summary: 'Every command runs in one visible, isolated terminal that keeps your system tidy.',
  blocks: [
    { t: 'p', x: 'Click the Terminal tab, or view in terminal on a run step, to watch output live, stop a command, or run your own.' },
    { t: 'h', x: 'Isolated' },
    { t: 'list', items: [
      'Global installs (`npm i -g`, `pnpm add -g`) go into the app own folder, not your system.',
      'Python packages go into a project `.venv`, created on the first `pip install`.',
      '`apt`, `brew`, `choco`, `winget` and `sudo` are refused.',
      'Dangerous commands ask for a click. Catastrophic ones are blocked.',
    ] },
    { t: 'h', x: 'pnpm first' },
    { t: 'table', head: ['You or the agent type', 'It runs'], rows: [
      ['`npm install x`', '`pnpm add x`'],
      ['`npm run dev`', '`pnpm run dev`'],
      ['`npx x`', '`pnpm dlx x`'],
      ['`yarn add x`', '`pnpm add x`'],
    ] },
    { t: 'p', x: 'If your project already has `package-lock.json` or `yarn.lock`, that package manager is kept. No pnpm installed? corepack is used. The terminal shows both what was asked and what ran.' },
    { t: 'h', x: 'Your node_modules stays yours' },
    { t: 'p', x: 'The workspace sees your dependencies through a link. Before the agent installs anything, the link is cut and a separate `node_modules` is built in the workspace.' },
    { t: 'note', kind: 'warn', x: 'The terminal keeps your system tidy. It is not a security sandbox, and code the model writes still runs with your permissions. Review what it does.' },
  ] }
