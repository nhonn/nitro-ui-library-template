---
title: Placeholder
description: API reference for the Placeholder HybridObject.
---

# Placeholder

```ts
import { Placeholder } from 'nitro-placeholder'
```

A `HybridObject` with Swift and Kotlin implementations. Every method is static.

## `add`

```ts
static add(a: number, b: number): number
```

Returns `a + b`, computed synchronously on the JavaScript thread.

## `greet`

```ts
static greet(name: string): Promise<string>
```

Resolves with a greeting for `name`, computed off the JavaScript thread.
