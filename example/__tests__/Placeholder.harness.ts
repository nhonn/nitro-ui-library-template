import { Placeholder } from 'nitro-placeholder'
import { describe, expect, it } from 'nitro-ui-harness'

// Runs inside the example app against the native module. Name platform-only files `*.ios.harness.ts` or `*.android.harness.ts`.
describe('Placeholder', () => {
  it('adds synchronously', () => {
    expect(Placeholder.add(2, 3)).toBe(5)
  })

  it('greets asynchronously', async () => {
    expect(await Placeholder.greet('Ada')).toBe('Hi, Ada!')
  })
})
