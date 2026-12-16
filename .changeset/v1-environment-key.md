---
"@gamebeast/core": minor
"@gamebeast/js": minor
"@gamebeast/node": minor
---

Markers and cohort checks reach custom environments. The SDK now sends the `environment` key to the `/sdk/v1/*` routes too, so `environment: "staging"` applies to every call instead of falling back to development for markers and cohorts. The startup warning about it is gone. `isstudio` is still sent for older backends.
