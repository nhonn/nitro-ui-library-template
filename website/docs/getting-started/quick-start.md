---
title: Quick start
description: Call nitro-placeholder from a NitroUI app.
---

# Quick start

```ts
import { Placeholder } from 'nitro-placeholder'

Placeholder.add(2, 3) // 5
await Placeholder.greet('Ada') // 'Hi, Ada!'
```

`add` runs synchronously on the JavaScript thread. `greet` returns a `Promise` that the native side resolves off the JavaScript thread.

## Next

See the [API reference](../api/nitro-placeholder.md) for every method.
