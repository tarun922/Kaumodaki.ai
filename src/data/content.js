import { MessageSquare, Eye, Bot, Compass, GraduationCap, FolderGit2, Undo2, KeyRound, Terminal, Mic, Puzzle } from 'lucide-react'

export const PROVIDERS = ['OpenRouter','NVIDIA NIM','Mistral','Gemini','Cerebras','Groq','Ollama','Claude','OpenAI','Kaggle / Colab']

export const MODES = [
  { icon: MessageSquare, name: 'Chat', text: 'Talk it through. Small talk stays small — a bare "hi" never triggers a plan.' },
  { icon: Eye, name: 'Ask', text: 'Read-only questions about your code. Nothing gets changed.' },
  { icon: Bot, name: 'Agent', text: 'Full tools: plan, edit, run tests and commit, inside a safe copy.' },
  { icon: Compass, name: 'Architect', text: 'Plans first, then builds once you agree.' },
  { icon: GraduationCap, name: 'Study', text: 'A tutor that plans, teaches and quizzes you.' },
]

export const AGENTS = [
  ['Scout', 'Picks the right skills and tools for this task before the main model starts.'],
  ['Pathfinder', 'Finds the exact files, functions and line ranges in a big codebase.'],
  ['Memory keeper', 'Folds long chats into summaries and learns durable facts about the project.'],
  ['Committer', 'Writes clean commit messages.'],
  ['Reviewer', 'Reads the diff after a run and reports only real problems.'],
  ['Decider', 'Settles grey-zone choices, and never overrides a safety rule.'],
]

export const SAFETY = [
  { icon: FolderGit2, title: 'Works in a safe copy', text: 'Kaumodaki edits a private clone on its own branch. Your repo is untouched until you apply.' },
  { icon: Undo2, title: 'Review, apply, undo', text: 'Pick the files you want. Anything you edited meanwhile is never overwritten. Roll back from the Timeline.' },
  { icon: Terminal, title: 'Isolated terminal', text: 'Installs stay in its own folder. Dangerous commands ask first; catastrophic ones are blocked.' },
  { icon: KeyRound, title: 'Your keys, encrypted', text: 'Keys sit in the OS keychain when available and are never shown back in the UI.' },
  { icon: Mic, title: 'Voice is opt-in', text: 'The "Ok Buddy" wake word runs offline on your machine. Audio is never stored.' },
  { icon: Puzzle, title: 'Plugins start disabled', text: 'Every plugin is off until you approve each permission it asks for.' },
]

export const STATS = [['5', 'modes'], ['157', 'built-in tools'], ['10+', 'model providers'], ['BSD-3', 'license']]
