import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'

// Read the actual installed Host-generated contract rather than a mocked remote.
const require = createRequire(import.meta.url)
describe('target Host command namespace', () => {
  it('still publishes commands/execute and commands/list in DSH 0.4.0-rc.1', () => {
    const generated = readFileSync(require.resolve('@deepseek-ai/dsh-commands/remote'), 'utf8')
    const client = readFileSync(new URL('../src/client/index.ts', import.meta.url), 'utf8')
    expect(generated).toContain("'commands/execute':")
    expect(generated).toContain("'commands/list':")
    expect(client).toContain("'remote.commands'")
    expect(client).toContain('ctx.remote.commands.execute(sessionId,')
  })
})
