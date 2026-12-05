import { PanelsTopLeft } from 'lucide-react'

export default { id: 'studio', title: 'Studio editor', icon: PanelsTopLeft,
  summary: 'A full editor and agent dashboard that works on the same safe copy.',
  blocks: [
    { t: 'p', x: 'Open Studio from the Studio button in the panel header, the tray menu, or `Ctrl/Cmd + Shift + B`. The bubble docks into a power slot at the top-left.' },
    { t: 'h', x: 'Power switch and safety' },
    { t: 'list', items: [
      'Click the bubble in its slot to switch the agent on or off. Off means it sleeps: no tasks, no wake word. You can still edit files.',
      'The editor works on the safe copy, never your real project. Your edits become one Timeline save point before the next agent task and show up in Apply.',
      'While the agent is working, the editor is read-only.',
    ] },
    { t: 'h', x: 'The editor' },
    { t: 'list', items: [
      'Tabs, syntax highlighting, search, folding, quick open and find in files.',
      'Ask about the selected code straight from the editor.',
      'Format runs Prettier (JS, TS, JSON, CSS, HTML, Vue, Markdown, YAML) and respects your `.prettierrc`. Format on save is a toggle.',
      'Dashboard shows agent status, working-copy branch, last command and recent tasks.',
    ] },
    { t: 'h', x: 'Extensions from Open VSX' },
    { t: 'p', x: 'The Extensions tab lists popular extensions and searches the rest. The download icon installs one and applies it immediately.' },
    { t: 'list', items: [
      'Works: colour themes, file-icon themes such as Material Icon Theme, and snippets.',
      'Extension code is never run, so an extension with none of those three is refused instead of installed as a dead entry.',
    ] },
    { t: 'h', x: 'Language support' },
    { t: 'p', x: 'Extensions, then Language support starts real language servers for completion, hover docs, error squiggles with a Problems tab, and go-to-definition.' },
    { t: 'table', head: ['Language', 'Setup'], rows: [
      ['Python (Pyright), TypeScript and JavaScript, HTML, CSS, JSON, YAML, Bash', 'One-click install into the app own `lsp/` folder. Needs Node and npm, nothing global'],
      ['Rust, Go, C and C++', 'rust-analyzer, gopls or clangd must already be installed. The panel shows the command'],
    ] },
    { t: 'h', x: 'AI suggestions' },
    { t: 'p', x: 'The AI suggest toggle is off by default. When on, it shows grey inline suggestions from your model, sending about 3000 characters around the cursor. Give it a small fast model under Settings, Micro agents, Code completer.' },
    { t: 'h', x: 'Documents and viewers' },
    { t: 'list', items: [
      'In Agent mode, ask for a PDF report, an Excel sheet with totals, a Word document or a slide deck. The `write_document` tool writes real files into your project, offline.',
      'Click any non-text file to open a viewer: Word, Excel, PowerPoint, PDF, images, audio, video and archives. Older formats need LibreOffice installed.',
    ] },
  ] }
