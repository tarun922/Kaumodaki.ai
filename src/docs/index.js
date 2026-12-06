import gettingStarted from './getting-started.js'
import modes from './modes.js'
import safeCopy from './safe-copy.js'
import models from './models.js'
import providers from './providers.js'
import commands from './commands.js'
import studio from './studio.js'
import terminal from './terminal.js'
import agents from './agents.js'
import voice from './voice.js'
import personality from './personality.js'
import plugins from './plugins.js'
import config from './config.js'
import security from './security.js'
import troubleshooting from './troubleshooting.js'
import license from './license.js'

export const PAGES = [gettingStarted, modes, safeCopy, models, providers, commands, studio, terminal, agents, voice, personality, plugins, config, security, troubleshooting, license]
export const GROUPS = [
  { title: 'Start here', ids: ['getting-started', 'modes', 'safe-copy'] },
  { title: 'Use it', ids: ['models', 'providers', 'commands', 'studio', 'terminal', 'agents', 'voice', 'personality'] },
  { title: 'Go deeper', ids: ['plugins', 'config', 'security', 'troubleshooting', 'license'] },
]
