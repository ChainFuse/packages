---
'@chainfuse/helpers': major
'@chainfuse/types': minor
---

Make both packages tree-shakable: they are marked free of side effects, so bundlers drop what you don't import

Removed from `@chainfuse/helpers`:

- `NetHelpers.cfApi` and `cfApiConfig`. Use `createClient` from `cloudflare/tree-shakable` with only the resources you need
- `NetHelpers.loggingFetch`, `loggingFetchInit`, `loggingFetchInitLogging`, `methodColors`, `isRequestLike` and the `LoggingFetchInitType` type. Use `fetch`
- The logging argument of `DiscordHelpers.discordRest` and `DiscordHelpers.disordRestLogging`. The cache lifetime is now the second argument

The `chalk`, `cloudflare` and `strip-ansi` dependencies are gone with them
