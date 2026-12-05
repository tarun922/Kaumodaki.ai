import { Moon, Bug, FileText } from 'lucide-react'
// Scripted examples for the demo section. They are illustrations, not live runs.
export const DEMOS = [
  { icon: Moon, label: 'Add dark mode', prompt: 'add dark mode to the settings page',
    steps: [['Scout', 'picked skills: react-hooks, css-variables'], ['Pathfinder', 'found Settings.jsx, theme.js, app.css'], ['Agent', 'editing theme.js and app.css in the safe copy'], ['Agent', 'pnpm test: 42 passed']],
    files: [['theme.js', 12, 2], ['Settings.jsx', 9, 1], ['app.css', 18, 0]],
    diff: [['-', 'const theme = "light"'], ['+', 'const theme = localStorage.getItem("theme") ?? "dark"'], ['+', 'document.documentElement.dataset.theme = theme']] },
  { icon: Bug, label: 'Fix a failing test', prompt: 'login.test.js is failing, fix it',
    steps: [['Scout', 'picked skills: debugging, node-testing'], ['Pathfinder', 'found login.js line 41 and login.test.js'], ['Agent', 'pnpm test: 1 failed, expected 200 got 401'], ['Agent', 'patch_file login.js, then pnpm test: 17 passed']],
    files: [['login.js', 3, 1]],
    diff: [['-', 'if (user.token === req.token) {'], ['+', 'if (user.token === req.headers.authorization) {']] },
  { icon: FileText, label: 'Make a PDF report', prompt: 'make a PDF report from sales.csv',
    steps: [['Scout', 'picked skill: write_document'], ['Agent', 'read_file sales.csv: 214 rows'], ['Agent', 'write_document report.pdf with a chart'], ['Agent', 'checked: report.pdf exists and opens']],
    files: [['report.pdf', 1, 0]],
    diff: [['+', 'report.pdf (new file, 3 pages)']] },
]
