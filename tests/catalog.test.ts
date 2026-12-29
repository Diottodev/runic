import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { afterAll, beforeAll, expect, test } from 'vitest'

const client = new Client({ name: 'catalog-test', version: '1' })

beforeAll(async () => {
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: ['--import', 'tsx', 'src/index.ts'],
    cwd: fileURLToPath(new URL('../', import.meta.url)),
  }))
}, 30000)

afterAll(() => client.close())

async function call(name: string, args: Record<string, unknown>) {
  const result = await client.callTool({ name, arguments: args })
  expect(result.isError).not.toBe(true)
  const [message] = result.content as Array<{ type: string; text: string }>
  expect(message.type).toBe('text')
  return message.text
}

test('search respects the result limit and the first match can be loaded', async () => {
  const result = await call('runic-search', { query: 'code-review', limit: 1 })
  expect(result).toContain('1. **code-review** (engineering)')
  expect(result).not.toMatch(/^2\. /m)
  const skill = await call('runic-get-skill', { name: 'code-review' })
  expect(skill).toMatch(/^# code-review \(engineering\)/)
  expect(skill).toContain('## How to Perform the Review')
})

test('domain filtering excludes unrelated skills', async () => {
  const list = await call('runic-list', { domain: 'marketing' })
  expect(list).toContain('content-humanizer')
  expect(list).not.toContain('code-review')
})

test('a missing name suggests how to return to the catalog', async () => {
  const hint = await call('runic-get-skill', { name: 'missing-test-skill-123' })
  expect(hint).toContain('not found')
  expect(hint).toContain('runic-list')
})
