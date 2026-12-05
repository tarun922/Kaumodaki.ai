import { MessageSquare } from 'lucide-react'

export default { id: 'modes', title: 'Modes', icon: MessageSquare,
  summary: 'Five modes decide how much freedom the agent gets. They all share one memory.',
  blocks: [
    { t: 'table', head: ['Mode', 'What it does'], rows: [
      ['Chat', 'Talk things through. It does not run commands or edit files.'],
      ['Ask', 'Read-only questions about your code. Nothing is changed.'],
      ['Agent', 'Full tools: plan, edit files, run commands and tests, commit.'],
      ['Architect', 'Plans first. Builds once you agree.'],
      ['Study', 'A tutor that plans what to learn, teaches one lesson at a time and quizzes you.'],
    ] },
    { t: 'h', x: 'Switching modes' },
    { t: 'p', x: 'Use the chips above the chat, or type `/chat`, `/ask`, `/agent <task>`, `/architect` or `/study <topic>`.' },
    { t: 'list', items: [
      'When Chat, Ask or Architect spots a job that needs doing, it asks once with buttons: shall I do it in Agent mode?',
      'Typing a plain yes, haan or kar do works too, and it switches to Agent mode and does the offered job.',
      'Say no and it stops asking for a few turns. `/agent` always works.',
    ] },
    { t: 'h', x: 'Small talk stays small' },
    { t: 'p', x: 'A bare hi, thanks or bye gets one short reply. It never starts a plan, never writes code. Anything that could be an instruction, like hi, fix the bug, goes the normal way.' },
    { t: 'h', x: 'It asks when it matters' },
    { t: 'p', x: 'In every mode the agent can stop and ask you a multiple-choice question instead of guessing. You can tick one or several answers, type your own, or skip.' },
    { t: 'list', items: [
      'Before a big or vague task (an app, a site, a deck, a refactor) it asks two to four questions, and Decide for me is always there.',
      'It skips questions for small fixes, go-aheads, resumed runs, or when you say just do it.',
      'For decks it asks how many slides, for reports how detailed. Say 10 slides and it keeps to that.',
    ] },
    { t: 'h', x: 'Study mode' },
    { t: 'p', x: 'Start with `/study <topic>` or the Study tab. Progress is saved in `.buddy/study/plan.json`, and `/progress` shows it. A lesson moves from not started to learning to getting there, and only becomes got it after you have moved two lessons further and still show you understand it.' },
  ] }
