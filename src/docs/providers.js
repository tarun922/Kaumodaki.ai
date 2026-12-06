import { KeyRound } from 'lucide-react'

export default { id: 'providers', title: 'Provider setup, one by one', icon: KeyRound,
  summary: 'Exact steps for every provider: where to get the key, where to paste it, which model to pick.',
  blocks: [
    { t: 'note', kind: 'info', x: 'Free tiers, limits and model lists change often. Check each provider site for today numbers. If a model is rejected, pick another one in the model list or paste a custom model id.' },
    { t: 'h', x: 'The same four steps for every key provider' },
    { t: 'steps', items: [
      ['Create the key', 'Sign up on the provider site (links below) and create an API key.'],
      ['Paste it', 'Open Settings and scroll to that provider. Paste the key in the API key box and press `Save`. Keys are stored outside your project and encrypted with your OS keychain when available.'],
      ['Pick a model', 'In the same section choose a model and press `Use`. That makes the provider your primary one.'],
      ['Set the order', 'Under Provider order, use the arrows to move providers up or down. They are tried top to bottom, and providers without a key are skipped.'],
    ] },
    { t: 'p', x: 'More keys for the same provider? Press `Add another`. They take turns, so a rate limit on one does not stop you. Use keys from your own account; making many accounts to dodge limits can break a provider rules.' },
    { t: 'table', head: ['Provider', 'Key looks like', 'Default model', 'Cost'], rows: [
      ['OpenRouter', '`sk-or-…`', '`openrouter/owl-alpha`', 'Free models and paid'],
      ['NVIDIA NIM', '`nvapi-…`', '`moonshotai/kimi-k2`', 'Free to start'],
      ['Mistral', 'any', '`codestral-latest`', 'Free tier and paid'],
      ['Gemini', 'any', '`gemini-2.0-flash`', 'Free tier and paid'],
      ['Cerebras', '`csk-…`', '`llama-4-scout-17b-16e-instruct`', 'Free tier and paid'],
      ['Groq', '`gsk_…`', '`llama-3.3-70b-versatile`', 'Free tier and paid'],
      ['Ollama', 'no key', '`kimi-k2.6:cloud`', 'Free locally, cloud by plan'],
      ['Claude', '`sk-ant-…`', '`claude-sonnet-5-5`', 'Paid'],
      ['OpenAI', '`sk-…`', 'pick in the list', 'Paid'],
    ] },

    { t: 'h', x: 'OpenRouter' },
    { t: 'p', x: 'One key, hundreds of models from many labs. A good first stop.' },
    { t: 'steps', items: [
      ['Get a key', 'Sign in at [openrouter.ai](https://openrouter.ai) and create a key at [openrouter.ai/keys](https://openrouter.ai/keys). It starts with `sk-or-`.'],
      ['Paste and Save', 'Settings, openrouter, paste, `Save`.'],
      ['Choose a model', 'Pick from the list, or choose Paste a custom model ID and copy an id from [openrouter.ai/models](https://openrouter.ai/models). Free variants usually end in `:free`.'],
    ] },
    { t: 'note', kind: 'tip', x: 'Free models have daily limits. Adding a small amount of credit usually raises them, see OpenRouter docs for the current numbers.' },

    { t: 'h', x: 'NVIDIA NIM' },
    { t: 'steps', items: [
      ['Get a key', 'Sign in at [build.nvidia.com](https://build.nvidia.com), open a model page and generate an API key. It starts with `nvapi-`.'],
      ['Paste and Save', 'Settings, nim, paste, `Save`.'],
      ['Choose a model', 'Kimi K2 and MiniMax Text-01 are in the list. For others, paste the model id shown on its page on build.nvidia.com.'],
    ] },

    { t: 'h', x: 'Mistral' },
    { t: 'steps', items: [
      ['Get a key', 'Sign in at [console.mistral.ai](https://console.mistral.ai), choose a plan and create a key under API keys. It may ask you to verify your phone number.'],
      ['Paste and Save', 'Settings, mistral, paste, `Save`.'],
      ['Choose a model', '`codestral-latest` is the code-tuned default. Mistral Small is fast and cheap, Large is the strongest.'],
    ] },

    { t: 'h', x: 'Gemini' },
    { t: 'steps', items: [
      ['Get a key', 'Open [aistudio.google.com](https://aistudio.google.com), choose Get API key and create one.'],
      ['Paste and Save', 'Settings, gemini, paste, `Save`. Kaumodaki talks to Gemini through its OpenAI-compatible endpoint.'],
      ['Choose a model', 'Gemini 2.0 Flash is the fast default. The 2.5 Flash and Pro models are in the list too.'],
    ] },

    { t: 'h', x: 'Cerebras' },
    { t: 'steps', items: [
      ['Get a key', 'Sign in at [cloud.cerebras.ai](https://cloud.cerebras.ai) and create an API key. It starts with `csk-`.'],
      ['Paste and Save', 'Settings, cerebras, paste, `Save`.'],
      ['Choose a model', 'Llama 4 Scout is the default. Cerebras changes its model list now and then. If you get model not found, pick another one or paste the current id from their docs.'],
    ] },

    { t: 'h', x: 'Groq' },
    { t: 'steps', items: [
      ['Get a key', 'Create one at [console.groq.com/keys](https://console.groq.com/keys). It starts with `gsk_`.'],
      ['Paste and Save', 'Settings, groq, paste, `Save`.'],
      ['Choose a model', 'Llama 3.3 70B is the default. GPT-OSS 120B is the stronger pick with tool calls.'],
    ] },
    { t: 'note', kind: 'tip', x: 'The same Groq key can power the mic button and the wake word. See the Voice page.' },

    { t: 'h', x: 'Ollama, local models' },
    { t: 'p', x: 'Runs on your own computer. No key, no account, nothing leaves the machine.' },
    { t: 'steps', items: [
      ['Install Ollama', 'Download it from [ollama.com/download](https://ollama.com/download).'],
      ['Pull a model', 'In a terminal, for example `ollama pull qwen2.5-coder` or `ollama pull llama3.3`.'],
      ['Connect', 'Settings, ollama. The Host box is optional and defaults to `http://localhost:11434`. Press `List my installed models`, pick one and press `Use`.'],
    ] },
    { t: 'note', kind: 'warn', x: 'Agent mode works best with models that handle tool calls well. If a small local model keeps getting stuck, switch to a bigger one.' },

    { t: 'h', x: 'Ollama, cloud models' },
    { t: 'p', x: 'Big models run on Ollama servers but you use them through the same local Ollama. Cloud model names end in `:cloud`, and you do not download them.' },
    { t: 'steps', items: [
      ['Sign in', 'Run `ollama signin` in a terminal, or sign in from the Ollama app.'],
      ['Pick a cloud model', 'Settings, ollama. Choose one ending in `:cloud`, such as `kimi-k2.6:cloud`, and press `Use`. Browse more at [ollama.com/search?c=cloud](https://ollama.com/search?c=cloud).'],
    ] },
    { t: 'p', x: 'Usage limits depend on your Ollama plan, see [ollama.com/pricing](https://ollama.com/pricing). Cloud prompts are processed by Ollama, so for a fully offline setup choose a local model instead.' },

    { t: 'h', x: 'Claude (Anthropic)' },
    { t: 'steps', items: [
      ['Get a key', 'Create one at [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys). It starts with `sk-ant-`. You need credit on the account.'],
      ['Paste and Save', 'Settings, anthropic, paste, `Save`.'],
      ['Choose a model', 'Sonnet for everyday coding, Haiku when you want it fast and cheap, Opus for the hardest tasks.'],
    ] },
    { t: 'note', kind: 'tip', x: 'Set a monthly spend limit in the provider console before you let Agent mode loose on a big task.' },

    { t: 'h', x: 'OpenAI' },
    { t: 'steps', items: [
      ['Get a key', 'Create one at [platform.openai.com/api-keys](https://platform.openai.com/api-keys). It starts with `sk-`. You need credit on the account.'],
      ['Paste and Save', 'Settings, openai, paste, `Save`.'],
      ['Choose a model', 'GPT-5 is the best, GPT-5 mini is fast and cheap, GPT-4.1 is great at code, o4-mini does reasoning.'],
    ] },

    { t: 'h', x: 'Proxy, a URL and a key' },
    { t: 'p', x: 'For Claude, GPT or Gemini through any gateway that gives you a URL and a key, such as LiteLLM, a company gateway or a temporary Kaggle proxy.' },
    { t: 'steps', items: [
      ['Fill the three boxes', 'Settings, Proxy. Enter the Proxy URL, the Proxy key and the model id. Leave Style on Auto-detect (recommended).'],
      ['Test', 'Press `Test`. It makes one tiny real request and tells you what went wrong if it fails.'],
    ] },
    { t: 'p', x: 'Kaggle-style proxy: paste `MODEL_PROXY_URL` as the URL and `MODEL_PROXY_API_KEY` as the key. Kaumodaki adds `/openapi` itself.' },
    { t: 'note', kind: 'warn', x: 'Whoever runs the proxy can see your prompts and code. Only use one you trust.' },

    { t: 'h', x: 'Cloud model, Kaggle or Colab' },
    { t: 'steps', items: [
      ['Start the notebook', 'Open `buddy/buddy.ipynb` on Kaggle (recommended) or Colab and run all cells.'],
      ['Copy the connect code', 'The notebook prints a code that starts with `buddy-cloud:`.'],
      ['Connect', 'Settings, Cloud model. Paste the code and press `Connect`, then `Test`. It becomes first in the provider order.'],
    ] },
    { t: 'p', x: 'The link changes every session, so paste a fresh code each time you start the notebook.' },

    { t: 'h', x: 'Web search key, optional' },
    { t: 'p', x: 'Without a key, web search falls back to DuckDuckGo. For better results add a Brave Search key from [api.search.brave.com](https://api.search.brave.com) under Settings, Web search.' },

    { t: 'h', x: 'If something fails' },
    { t: 'table', head: ['You see', 'Usually means', 'Do this'], rows: [
      ['401 or 403', 'Key is wrong or incomplete', 'Paste it again, no spaces. Press `Clear` and add it fresh'],
      ['402', 'No credit on the account', 'Add credit, or switch to a free provider'],
      ['429', 'Rate limit', 'Wait a minute, or `Add another` key, or move another provider up'],
      ['Model not found', 'The id changed or you have no access', 'Pick another model, or paste the current id'],
      ['Nothing happens', 'No provider has a key', 'Check Provider order. Each row shows how many keys it has'],
    ] },
  ] }
