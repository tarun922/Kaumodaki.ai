import { FolderGit2, Bot, FileDiff, Undo2 } from 'lucide-react'
export const STEPS = [
  { icon: FolderGit2, title: 'Safe copy', text: 'Pick a project folder. Kaumodaki clones it onto its own branch.' },
  { icon: Bot, title: 'Agent works', text: 'It plans, edits, runs your tests and commits, only inside the copy.' },
  { icon: FileDiff, title: 'Review & Apply', text: 'See every changed file, pick what you want, merge.' },
  { icon: Undo2, title: 'Undo anytime', text: 'The Timeline brings back any save point in one click.' },
]
