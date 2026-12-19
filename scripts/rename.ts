// One-shot: renames the template module, then deletes itself. Usage: bun run rename nitro-my-module
import { $ } from 'bun'
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const name = process.argv[2] ?? ''
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(name) || name === 'nitro-placeholder') {
  console.error('Usage: bun run rename <kebab-case-name>, for example nitro-camera-kit')
  process.exit(1)
}

const pascal = (words: string[]) =>
  words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('')
const words = name.split('-')
const objectWords = words[0] === 'nitro' && words.length > 1 ? words.slice(1) : words
// Longest tokens first: `nitro-placeholder` and `NitroPlaceholder` contain the shorter ones.
const replacements: [string, string][] = [
  ['nitro-placeholder', name],
  ['NitroPlaceholder', pascal(words)],
  ['nitroplaceholder', words.join('')],
  ['Placeholder', pascal(objectWords)],
]
const rename = (text: string) =>
  replacements.reduce((result, [from, to]) => result.replaceAll(from, to), text)

const root = join(import.meta.dir, '..')
const self = 'scripts/rename.ts'
const files = (await $`git ls-files -co --exclude-standard`.cwd(root).text())
  .split('\n')
  .filter((file) => file !== '' && file !== self)

for (const file of files) {
  const path = join(root, file)
  const bytes = readFileSync(path)
  if (bytes.includes(0)) continue
  const text = bytes.toString('utf8')
  const renamed = rename(text)
  if (renamed !== text) writeFileSync(path, renamed)
}

// Rename every path segment holding a token, parents before children.
const segments = new Set<string>()
for (const file of files) {
  const parts = file.split('/')
  parts.forEach((part, index) => {
    if (rename(part) !== part) segments.add(parts.slice(0, index + 1).join('/'))
  })
}
for (const segment of [...segments].toSorted((a, b) => a.split('/').length - b.split('/').length)) {
  const from = join(root, rename(dirname(segment)), segment.split('/').pop()!)
  const to = join(root, rename(segment))
  mkdirSync(dirname(to), { recursive: true })
  renameSync(from, to)
}

// Stale bindings with the old names; `bun install` regenerates them.
rmSync(join(root, 'packages', name, 'nitrogen'), { recursive: true, force: true })

const manifest = join(root, 'package.json')
writeFileSync(
  manifest,
  readFileSync(manifest, 'utf8').replace('    "rename": "bun scripts/rename.ts",\n', ''),
)
const readme = join(root, 'README.md')
writeFileSync(
  readme,
  readFileSync(readme, 'utf8').replace(/<!-- template -->[\s\S]*?<!-- \/template -->\n\n/, ''),
)
rmSync(join(root, 'scripts'), { recursive: true })
// Longer or shorter names change Markdown table widths.
await $`bun fmt`.cwd(root).quiet()

console.log(
  `Renamed to ${name}. Run \`bun install\` to regenerate the bindings and prepare the example.`,
)
