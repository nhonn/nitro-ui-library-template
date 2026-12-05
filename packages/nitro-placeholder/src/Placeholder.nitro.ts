import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/Placeholder'

/**
 * Sample Nitro module. Replace these methods with the library's API, then run `bun run specs`.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridPlaceholder' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPlaceholder' } })
export declare class Placeholder extends HybridObject {
  /** Returns `a + b`, computed synchronously on the JavaScript thread. */
  static add(a: number, b: number): number

  /** Resolves with a greeting for `name`, computed off the JavaScript thread. */
  static greet(name: string): Promise<string>
}
