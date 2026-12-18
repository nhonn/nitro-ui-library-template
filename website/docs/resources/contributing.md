---
title: Contributing
description: Set up the workspace, run the checks and open a pull request.
---

# Contributing

Bug reports, fixes and documentation improvements are welcome. Report a bug with the [issue templates](https://github.com/nhonn/nitro-placeholder/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.4.5 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install # links the workspace, generates bindings and prepares the example
```

| Path                                                 | Contents                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------- |
| `packages/nitro-placeholder/src`                     | The TypeScript API and the `Placeholder.nitro.ts` Nitro spec. |
| `packages/nitro-placeholder/ios`                     | The Swift implementation.                                     |
| `packages/nitro-placeholder/android/src/main/java/…` | The Kotlin implementation.                                    |
| `example`                                            | A NitroUI app that calls the API, and the native tests.       |
| `website`                                            | This documentation site.                                      |

After changing `Placeholder.nitro.ts` or a type it imports, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check # `bun run format` fixes formatting
bun run typecheck
bun run test
```

`bun run test` runs the TypeScript unit tests. Native behaviour is covered by harness tests in `example/__tests__`, which run inside the example app:

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.

## Documentation site

```sh
cd website
bun install
bun run start # dev server with hot reload
bun run build # static site in website/build
```

## Pull requests

- Keep the Swift and Kotlin implementations in step.
- Add an entry under `## [Unreleased]` in `packages/nitro-placeholder/CHANGELOG.md` for user-visible changes.
- Add or update harness tests for native behaviour.

See [CONTRIBUTING.md](https://github.com/nhonn/nitro-placeholder/blob/main/CONTRIBUTING.md) for the release process.
