import { ShieldCheck } from 'lucide-react'

export default { id: 'safe-copy', title: 'Safe copy, Apply and Undo', icon: ShieldCheck,
  summary: 'The agent never edits your project directly. You review its work, then bring it in.',
  blocks: [
    { t: 'h', x: 'How the safe copy works' },
    { t: 'list', items: [
      'When you open a project, Kaumodaki clones it into `<project>/.buddy/workspace` and does all its work there, on its own branch called `buddy`.',
      'If the folder is not a git repo it makes a plain copy. It never runs `git init` in your folder.',
      'Your uncommitted edits are carried into the copy before every request, so it sees what you see.',
      'Every agent task is committed on the `buddy` branch.',
    ] },
    { t: 'h', x: 'Your first task, end to end' },
    { t: 'steps', items: [
      ['Switch to Agent mode', 'Click the Agent chip or type `/agent` followed by the job.'],
      ['Watch it work', 'The Terminal and Activity tabs show every command and step live. You can stop at any time.'],
      ['Open Apply', 'The badge on the Apply button shows how many files are waiting. Click a file to read its diff.'],
      ['Apply what you like', 'Tick the files and press Apply. They land in your folder as plain, uncommitted edits to review and commit yourself.'],
    ] },
    { t: 'h', x: 'Two ways to bring work in' },
    { t: 'table', head: ['Button', 'What happens'], rows: [
      ['Apply N files to my project', 'Copies the ticked files into your folder. A file you edited yourself is unticked and is never overwritten.'],
      ['Merge into my branch', 'Does a real `git merge` (needs a clean working tree), then moves the copy forward so the next task starts from your code.'],
    ] },
    { t: 'p', x: 'Prefer the command line? `/apply` puts the branch into your repo as `buddy` without touching your working tree, and `/apply merge` merges it.' },
    { t: 'code', lang: 'bash', x: 'git diff main..buddy' },
    { t: 'h', x: 'Timeline and undo' },
    { t: 'list', items: [
      'Chat, then Timeline, lists every save point with time and file count.',
      'Go back takes two clicks. The spot you left stays as Undo going back, so nothing is lost.',
      '`/undo` restores files from the last checkpoint and is itself undoable. Checkpoints live in `.buddy/checkpoints.git`.',
    ] },
    { t: 'h', x: 'After a crash or power cut' },
    { t: 'p', x: 'Files are written atomically (temp file, flush, rename), so a file is either the full old or the full new version. A run journal in `.buddy/journal.json` records the task and finished steps. Reopen the project and a Resume or Discard banner appears. Resume continues with only the missing work. Your own project is never touched.' },
    { t: 'code', lang: 'text', x: '/workspace          where it works and what changed\n/workspace reset    start over from your project as it is now' },
    { t: 'note', kind: 'tip', x: 'Add `.buddy/` to your `.gitignore` unless you want to share the blueprint it writes.' },
  ] }
