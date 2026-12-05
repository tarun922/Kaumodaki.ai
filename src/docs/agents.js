import { Sparkles } from 'lucide-react'

export default { id: 'agents', title: 'Micro agents', icon: Sparkles,
  summary: 'Small helpers prepare, check and summarise around the main model.',
  blocks: [
    { t: 'table', head: ['Agent', 'Job'], rows: [
      ['Scout', 'Picks the right skills and tools for this task before the main model starts.'],
      ['Pathfinder', 'Finds the exact files, functions and line ranges in a large or unfamiliar codebase.'],
      ['Memory keeper', 'Folds long chats into summaries and learns durable facts about you and the project.'],
      ['Committer', 'Writes clean commit messages.'],
      ['Reviewer', 'Reads the diff after a run and reports only real problems.'],
      ['Decider', 'Settles grey-zone choices the keyword rules can only guess at.'],
    ] },
    { t: 'p', x: 'Scout runs for nearly every message and Pathfinder pre-locates the relevant code. Their advice is put in front of the main model. They are on by default and use your main model unless you give them their own under Settings, Micro agents, so a tiny fast model can do the scouting.' },
    { t: 'h', x: 'The Decider' },
    { t: 'table', head: ['Decision', 'The Decider may', 'Needs confidence'], rows: [
      ['Chat or Agent', 'Switch to Agent with a restated task', '0.75 or more'],
      ['Ask questions first', 'Veto a needless round, or add a missing one', '0.85 to veto, 0.8 to add'],
      ['Focus conflict', 'Say same area, so no question', '0.8 or more'],
      ['Suspicious link', 'Make it stricter. It can never approve anything', '0.8 or more'],
    ] },
    { t: 'p', x: 'It never overrides a safety rule. With no OpenRouter key, switched off, or on any error, the plain rules decide. It sees your message text, and for links the URL without its query string.' },
    { t: 'code', lang: 'bash', x: 'BUDDY_NO_DECIDER=1    # keep everything local' },
  ] }
