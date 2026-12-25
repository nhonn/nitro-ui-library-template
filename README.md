# nitro-placeholder

[![CI](https://github.com/nhonn/nitro-placeholder/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-placeholder/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-placeholder)](https://www.npmjs.com/package/nitro-placeholder)

<!-- template -->

## Use this template

A Nitro 1.0 module library for [NitroUI](https://nitro-ui.com) apps: one Swift and Kotlin `HybridObject`, an example app, harness tests and CI. To start a new library:

```sh
bun install
bun run rename nitro-my-module   # renames the package, Swift module, namespaces, paths and docs, then deletes itself
bun install                      # regenerates the bindings and prepares the example under the new name
```

`rename` maps `nitro-my-module` to the package `nitro-my-module`, the Swift module and C++ library `NitroMyModule`, the C++ namespace and Kotlin package `nitromymodule` (`com.margelo.nitro.nitromymodule`), and the `HybridObject` `MyModule`. Then replace the sample API in `src/MyModule.nitro.ts`, `ios/HybridMyModule.swift` and `android/…/HybridMyModule.kt`, and add native dependencies to `Package.swift` and `android/build.gradle`. Rewrite the docs in `website/src/content/docs` for the new API, and point `site` in `website/astro.config.ts` at your domain.

<!-- /template -->

Nitro module for [NitroUI](https://nitro-ui.com) apps, built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.137`).

```sh
bun add nitro-placeholder
```

Requires `nitro-ui-renderer` 0.6.1 or later. Setup and API: [package README](packages/nitro-placeholder/README.md).

| Path                                                       | Contents                                                                                                                                                                                                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-placeholder`](packages/nitro-placeholder) | The published package: `Placeholder` spec, Swift and Kotlin implementations, Swift package and Gradle dependencies. See its [README](packages/nitro-placeholder/README.md).                                                                            |
| [`example`](example)                                       | A NitroUI app that calls the API, and the native harness tests.                                                                                                                                                                                        |
| [`website`](website)                                       | The documentation site, built with [Nimbus](https://nimbus-docs.com): `cd website && bun install && bun run dev`.                                                                                                                                      |
| [`.agents/skills`](.agents/skills)                         | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test         # TypeScript unit tests
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the native tests and pull request checklist, and the [changelog](packages/nitro-placeholder/CHANGELOG.md) for releases.

The root `overrides` pin `nitro-core` and `nitrogen` to the same nightly for the whole workspace, including the NitroUI CLI that prepares the example.

## Run the example

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```

Restore the skills on a fresh clone with `bunx skills install`.

Part of [OtterSpark OSS](https://oss.otterspark.xyz/).

## License

[MIT](LICENSE)
