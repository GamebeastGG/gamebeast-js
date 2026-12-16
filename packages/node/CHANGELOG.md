# @gamebeast/node

## 1.2.0

### Minor Changes

- 9933aff: Markers and cohort checks reach custom environments. The SDK now sends the `environment` key to the `/sdk/v1/*` routes too, so `environment: "staging"` applies to every call instead of falling back to development for markers and cohorts. The startup warning about it is gone. `isstudio` is still sent for older backends.

### Patch Changes

- Updated dependencies [9933aff]
  - @gamebeast/core@1.2.0

## 1.1.0

### Minor Changes

- cbcfd52: Markers can name their own server unit for server-unit experiments.

  - `@gamebeast/node`: `markers.send(name, properties, { serverId })` overrides the process's `serverId` for that marker, so one multi-tenant process can report for many units (e.g. one per organization).
  - `@gamebeast/js`: `markers.send(name, properties, { serverId })` attributes a browser marker to a server unit.
  - A malformed `serverId` (empty, or over 128 characters) is dropped with a warning; the marker is still sent.
  - Requires `@gamebeast/sdk-contract` 1.2.0.

- 04c61bb: Deeplink and UTM attribution for website deeplinks.

  - `@gamebeast/js` reads the landing URL when it starts. The first deeplink (`utm_id=gb_<slug>`) or UTM campaign in a session is kept for the whole session, shared across tabs, and sent with every marker. A Gamebeast deeplink also records a `$deeplink_landing` marker. New options `captureAttribution` (default `true`) and `stripAttributionParams` (default `false`), a `captureAttribution(url)` method for single-page apps, and an `attribution` getter.
  - `@gamebeast/node`: `markers.send(name, properties, { deeplink })` attributes server-side markers, e.g. with the browser's `attribution` forwarded in a request. `parseAttribution(url, referrer?)` is exported for server-rendered landings.
  - Requires `@gamebeast/sdk-contract` 1.1.0.

### Patch Changes

- Updated dependencies [cbcfd52]
- Updated dependencies [04c61bb]
  - @gamebeast/core@1.1.0
