# nitro-placeholder

Nitro module for [NitroUI](https://nitro-ui.com) apps, built on Nitro 1.0 (`nitro-core`) with Swift and Kotlin implementations.

## Install

```sh
bun add nitro-placeholder
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources and Gradle dependencies into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.138.g43e09c161101` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so an app whose NitroUI release pins another nightly (NitroUI 0.3.0 pins `.137`) must override both packages in its `package.json`:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.138.g43e09c161101",
  "nitrogen": "1.0.0-alpha.nightly.138.g43e09c161101"
}
```

## Usage

```ts
import { Placeholder } from 'nitro-placeholder'

Placeholder.add(2, 3) // 5
await Placeholder.greet('Ada') // 'Hi, Ada!'
```

## API

| Method                    | Returns           | Description                                        |
| ------------------------- | ----------------- | -------------------------------------------------- |
| `Placeholder.add(a, b)`   | `number`          | `a + b`, computed synchronously.                   |
| `Placeholder.greet(name)` | `Promise<string>` | A greeting for `name`, computed off the JS thread. |

## License

MIT
