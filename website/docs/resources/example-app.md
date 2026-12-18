---
title: Example app
description: Run the NitroUI example that calls the API.
---

# Example app

[`example`](https://github.com/nhonn/nitro-placeholder/tree/main/example) is a NitroUI app that calls the API. It also holds the native [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests in `example/__tests__`.

## Run it

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```
