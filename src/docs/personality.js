import { Palette } from 'lucide-react'

export default { id: 'personality', title: 'Personality and themes', icon: Palette,
  summary: 'Design how it talks. Core honesty and safety rules always stay on top.',
  blocks: [
    { t: 'p', x: 'Open the Personality tab or type `/persona`.' },
    { t: 'table', head: ['Section', 'Controls'], rows: [
      ['Presets', 'Friendly Buddy, Senior Mentor, Hype Partner, Straight Shooter, Zen Guide, Pair Programmer, Hinglish Yaar, Professional'],
      ['Identity', 'Name and how it presents'],
      ['Voice', 'Base tone and reply language, including Hinglish, Hindi, Spanish, French, German, Portuguese or your own'],
      ['Style dials', 'Warmth, humor, formality, directness, energy, detail, emoji, proactivity'],
      ['Coding style', 'Comment level, and whether answers lead with code or explanation'],
      ['Your rules', 'Extra instructions and a never do this list'],
      ['Try it', 'Test a sample question, or view the exact system prompt'],
    ] },
    { t: 'list', items: [
      'Save for all projects, or only this project (stored in `.buddy/persona.json`).',
      'Copy JSON and Import let you share a personality. Changes apply from the next message.',
      'A fixed block of core rules is always added after the personality and wins over it: be honest about what was run and tested, confirm destructive commands, flag real problems.',
    ] },
    { t: 'h', x: 'Themes' },
    { t: 'p', x: 'Nine themes, including Midnight, OLED, Daylight, Paper and Auto, plus accent colour, blur, radius and spacing.' },
  ] }
