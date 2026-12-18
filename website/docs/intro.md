---
title: Overview
slug: /
description: nitro-placeholder, a Nitro 1.0 module for NitroUI apps on iOS and Android.
---

# nitro-placeholder

Nitro module for [NitroUI](https://nitro-ui.com) apps. The package is a Nitro 1.0 module (`nitro-core`) with Swift and Kotlin implementations behind one typed TypeScript API.

```sh
bun add nitro-placeholder
```

## What you get

| Capability       | What it does                                                                         |
| ---------------- | ------------------------------------------------------------------------------------ |
| Synchronous call | `Placeholder.add(a, b)` returns on the JavaScript thread, with no bridge round trip. |
| Async call       | `Placeholder.greet(name)` resolves a `Promise` computed off the JavaScript thread.   |
| Native code      | Swift on iOS, Kotlin on Android, bound by Nitrogen from one `HybridObject` spec.     |

## Requirements

- `nitro-ui-renderer` 0.6.1 or newer, the package's peer dependency.
- `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`, the nightly NitroUI 0.6.1 pins.

## Next steps

1. [Install the package](./getting-started/installation.md).
2. Follow the [quick start](./getting-started/quick-start.md) to call it from your app.
