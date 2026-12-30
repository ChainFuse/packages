# @chainfuse/helpers

## 6.0.0

### Major Changes

- [#1175](https://github.com/ChainFuse/packages/pull/1175) [`11f4c48`](https://github.com/ChainFuse/packages/commit/11f4c4880b68121255e25e3e918dfb3dc224a20c) Thanks [@demosjarco](https://github.com/demosjarco)! - Make both packages tree-shakable: they are marked free of side effects, so bundlers drop what you don't import

    Removed from `@chainfuse/helpers`:

    - `NetHelpers.cfApi` and `cfApiConfig`. Use `createClient` from `cloudflare/tree-shakable` with only the resources you need
    - `NetHelpers.loggingFetch`, `loggingFetchInit`, `loggingFetchInitLogging`, `methodColors`, `isRequestLike` and the `LoggingFetchInitType` type. Use `fetch`
    - The logging argument of `DiscordHelpers.discordRest` and `DiscordHelpers.disordRestLogging`. The cache lifetime is now the second argument

    The `chalk`, `cloudflare` and `strip-ansi` dependencies are gone with them

### Patch Changes

- Updated dependencies [[`3a7ef7f`](https://github.com/ChainFuse/packages/commit/3a7ef7f690ec698183b9a45ab9deb249bdbf4ea1), [`11f4c48`](https://github.com/ChainFuse/packages/commit/11f4c4880b68121255e25e3e918dfb3dc224a20c)]:
    - @chainfuse/types@5.0.0

## 5.0.11

### Patch Changes

- [`545a2ac`](https://github.com/ChainFuse/packages/commit/545a2ac9045528ce301a17889dd5e31d77828488) Thanks [@demosjarco](https://github.com/demosjarco)! - `SuruId.suruCreate` / `suruCreateSync` drew their default `suffixRandom` and `stableRandom` once per process instead of once per call: the byte-length `.check()` sat on the `_default` wrapper, and cloning the schema evaluated the default getter a single time. The check now sits on the input union, so every call without an explicit random gets fresh bytes.

## 5.0.10

### Patch Changes

- [#1146](https://github.com/ChainFuse/packages/pull/1146) [`38f88cb`](https://github.com/ChainFuse/packages/commit/38f88cb2b9d49bf11fbb16080178994fd19d0ef6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, @azure/identity, ai

- [#1147](https://github.com/ChainFuse/packages/pull/1147) [`32f8094`](https://github.com/ChainFuse/packages/commit/32f809429a68fa7107686551bef5871abd03c048) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump eslint, typescript-eslint

- [#1148](https://github.com/ChainFuse/packages/pull/1148) [`da9cb59`](https://github.com/ChainFuse/packages/commit/da9cb5913b91c7d933edf56c15e04e94a0cc3975) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump drizzle-orm

- [#1138](https://github.com/ChainFuse/packages/pull/1138) [`e9bf951`](https://github.com/ChainFuse/packages/commit/e9bf951003caf5901076815063926e6f97ee0dee) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump ip-address

- [#1149](https://github.com/ChainFuse/packages/pull/1149) [`a358165`](https://github.com/ChainFuse/packages/commit/a358165e1d12e0de1f15bc9fd15a3044ed39719d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types
- Updated dependencies [[`38f88cb`](https://github.com/ChainFuse/packages/commit/38f88cb2b9d49bf11fbb16080178994fd19d0ef6), [`32f8094`](https://github.com/ChainFuse/packages/commit/32f809429a68fa7107686551bef5871abd03c048), [`da9cb59`](https://github.com/ChainFuse/packages/commit/da9cb5913b91c7d933edf56c15e04e94a0cc3975), [`e9bf951`](https://github.com/ChainFuse/packages/commit/e9bf951003caf5901076815063926e6f97ee0dee), [`a358165`](https://github.com/ChainFuse/packages/commit/a358165e1d12e0de1f15bc9fd15a3044ed39719d)]:
    - @chainfuse/types@4.2.36

## 5.0.9

### Patch Changes

- [#1131](https://github.com/ChainFuse/packages/pull/1131) [`bb919d2`](https://github.com/ChainFuse/packages/commit/bb919d2a604e546f0de5bf952f6cc34474147f4d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, @ai-sdk/provider, @azure/identity, ai

- [#1124](https://github.com/ChainFuse/packages/pull/1124) [`64fe694`](https://github.com/ChainFuse/packages/commit/64fe6944a0c97c4af67dc5b78110fc41cf550df2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump chalk

- [#1130](https://github.com/ChainFuse/packages/pull/1130) [`32396d9`](https://github.com/ChainFuse/packages/commit/32396d9a19266a66ef1391ad881d40f6475451a2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump eslint, prettier, typescript-eslint

- [#1125](https://github.com/ChainFuse/packages/pull/1125) [`e2f0e4e`](https://github.com/ChainFuse/packages/commit/e2f0e4ea1b1f3097d2ec18dee4d37eba13e3bde8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#1123](https://github.com/ChainFuse/packages/pull/1123) [`564ced7`](https://github.com/ChainFuse/packages/commit/564ced76251f0121036f8a7afcd0b03032b8ad1e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types, @types/node

- [#1126](https://github.com/ChainFuse/packages/pull/1126) [`198326c`](https://github.com/ChainFuse/packages/commit/198326c2b59e580eae20e9e38b449e50c9ada578) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump uuid

- [#1122](https://github.com/ChainFuse/packages/pull/1122) [`1130757`](https://github.com/ChainFuse/packages/commit/1130757efde27e01fcbf76b60b85435b4a8db45a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod
- Updated dependencies [[`bb919d2`](https://github.com/ChainFuse/packages/commit/bb919d2a604e546f0de5bf952f6cc34474147f4d), [`64fe694`](https://github.com/ChainFuse/packages/commit/64fe6944a0c97c4af67dc5b78110fc41cf550df2), [`32396d9`](https://github.com/ChainFuse/packages/commit/32396d9a19266a66ef1391ad881d40f6475451a2), [`e2f0e4e`](https://github.com/ChainFuse/packages/commit/e2f0e4ea1b1f3097d2ec18dee4d37eba13e3bde8), [`564ced7`](https://github.com/ChainFuse/packages/commit/564ced76251f0121036f8a7afcd0b03032b8ad1e), [`198326c`](https://github.com/ChainFuse/packages/commit/198326c2b59e580eae20e9e38b449e50c9ada578), [`1130757`](https://github.com/ChainFuse/packages/commit/1130757efde27e01fcbf76b60b85435b4a8db45a), [`6e14e35`](https://github.com/ChainFuse/packages/commit/6e14e35973d04bda50fd363799a7d6d444ee17a4)]:
    - @chainfuse/types@4.2.35

## 5.0.8

### Patch Changes

- [#1115](https://github.com/ChainFuse/packages/pull/1115) [`d59a205`](https://github.com/ChainFuse/packages/commit/d59a2050da4a200eefc08ab9297b1b437a313bcb) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump js-yaml, lerna
- Updated dependencies [[`32e8b7d`](https://github.com/ChainFuse/packages/commit/32e8b7d79160554b1dd5a44b84389f9b46f239cc), [`d59a205`](https://github.com/ChainFuse/packages/commit/d59a2050da4a200eefc08ab9297b1b437a313bcb)]:
    - @chainfuse/types@4.2.34

## 5.0.7

### Patch Changes

- [`f97ba33`](https://github.com/ChainFuse/packages/commit/f97ba33c11ab41c9603ecc61c17f42acacab6f9c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, @ai-sdk/provider, @azure/arm-resources-subscriptions, @azure/identity, ai, openai, workers-ai-provider

- [`3a501dc`](https://github.com/ChainFuse/packages/commit/3a501dcefb4cda72cbc99f6bc4b5f6e72285b7d0) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump brace-expansion

- [`272a35e`](https://github.com/ChainFuse/packages/commit/272a35e30035174c2d37f0a2313460176f03b9c1) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump chalk

- [`4de4bd6`](https://github.com/ChainFuse/packages/commit/4de4bd61c9eb812c4b63a6f8f56dcf0579e09844) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump cloudflare

- [#1109](https://github.com/ChainFuse/packages/pull/1109) [`3c23290`](https://github.com/ChainFuse/packages/commit/3c232902b5672b697897486d6075fb3401502ec1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump cloudflare

- [`a0c1f84`](https://github.com/ChainFuse/packages/commit/a0c1f841e046d8c80b8277387521989e13b1d92a) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump eslint, prettier, typescript-eslint

- [`422a78c`](https://github.com/ChainFuse/packages/commit/422a78c9d19d7f2faa99706b97528764dff79f8d) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @discordjs/rest

- [`e8e6ae0`](https://github.com/ChainFuse/packages/commit/e8e6ae0ce5d48f5d9ede30e51028e56474c6e407) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump http-cache-semantics

- [`7cf3420`](https://github.com/ChainFuse/packages/commit/7cf3420b1de35a67581447fb035a5507b036df37) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @humanfs/node

- [`da44123`](https://github.com/ChainFuse/packages/commit/da4412342e79a162f07a990504b2a04790c2304f) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump ip-address

- [`2214dd3`](https://github.com/ChainFuse/packages/commit/2214dd3373364a29780e7091b2e8534e11f443bf) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @changesets/changelog-github, @changesets/cli, lerna

- [#1110](https://github.com/ChainFuse/packages/pull/1110) [`3267cd2`](https://github.com/ChainFuse/packages/commit/3267cd23c02050d9447df000eaf5f2623fb316c0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [`734c1db`](https://github.com/ChainFuse/packages/commit/734c1db2010f86fad70afe4bd6179adeac7165b3) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump postcss-selector-parser

- [`7327d0b`](https://github.com/ChainFuse/packages/commit/7327d0b714bff0b2c7a82d9d16b926d932efec4f) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump tsx

- [#1111](https://github.com/ChainFuse/packages/pull/1111) [`cfeecd5`](https://github.com/ChainFuse/packages/commit/cfeecd5865cf3a0ae92a6423b79a282739ba6eee) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [`3f74464`](https://github.com/ChainFuse/packages/commit/3f74464f9ae71362feb2da2ecbb0358ed4fc5ea7) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @types/node, @cloudflare/workers-types

- [`91af0a6`](https://github.com/ChainFuse/packages/commit/91af0a64bc990dca94ea8a4d958ebcaf00e8a86b) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump uuid

- [#1107](https://github.com/ChainFuse/packages/pull/1107) [`e750121`](https://github.com/ChainFuse/packages/commit/e750121a868b00a2d2c597fcf77cd501fd0313d9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump zod
- Updated dependencies [[`f97ba33`](https://github.com/ChainFuse/packages/commit/f97ba33c11ab41c9603ecc61c17f42acacab6f9c), [`3a501dc`](https://github.com/ChainFuse/packages/commit/3a501dcefb4cda72cbc99f6bc4b5f6e72285b7d0), [`272a35e`](https://github.com/ChainFuse/packages/commit/272a35e30035174c2d37f0a2313460176f03b9c1), [`4de4bd6`](https://github.com/ChainFuse/packages/commit/4de4bd61c9eb812c4b63a6f8f56dcf0579e09844), [`3c23290`](https://github.com/ChainFuse/packages/commit/3c232902b5672b697897486d6075fb3401502ec1), [`a0c1f84`](https://github.com/ChainFuse/packages/commit/a0c1f841e046d8c80b8277387521989e13b1d92a), [`422a78c`](https://github.com/ChainFuse/packages/commit/422a78c9d19d7f2faa99706b97528764dff79f8d), [`e8e6ae0`](https://github.com/ChainFuse/packages/commit/e8e6ae0ce5d48f5d9ede30e51028e56474c6e407), [`7cf3420`](https://github.com/ChainFuse/packages/commit/7cf3420b1de35a67581447fb035a5507b036df37), [`da44123`](https://github.com/ChainFuse/packages/commit/da4412342e79a162f07a990504b2a04790c2304f), [`2214dd3`](https://github.com/ChainFuse/packages/commit/2214dd3373364a29780e7091b2e8534e11f443bf), [`3267cd2`](https://github.com/ChainFuse/packages/commit/3267cd23c02050d9447df000eaf5f2623fb316c0), [`734c1db`](https://github.com/ChainFuse/packages/commit/734c1db2010f86fad70afe4bd6179adeac7165b3), [`7327d0b`](https://github.com/ChainFuse/packages/commit/7327d0b714bff0b2c7a82d9d16b926d932efec4f), [`cfeecd5`](https://github.com/ChainFuse/packages/commit/cfeecd5865cf3a0ae92a6423b79a282739ba6eee), [`3f74464`](https://github.com/ChainFuse/packages/commit/3f74464f9ae71362feb2da2ecbb0358ed4fc5ea7), [`91af0a6`](https://github.com/ChainFuse/packages/commit/91af0a64bc990dca94ea8a4d958ebcaf00e8a86b), [`e750121`](https://github.com/ChainFuse/packages/commit/e750121a868b00a2d2c597fcf77cd501fd0313d9)]:
    - @chainfuse/types@4.2.33

## 5.0.6

### Patch Changes

- [#1048](https://github.com/ChainFuse/packages/pull/1048) [`cb90346`](https://github.com/ChainFuse/packages/commit/cb90346d6622ec7dc05636c76d3b62c8d9eda42f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [`076efa7`](https://github.com/ChainFuse/packages/commit/076efa7fc20a673ef72f2e2a65865c67675c6301) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump eslint, prettier, typescript-eslint

- [`b488874`](https://github.com/ChainFuse/packages/commit/b4888748875c580f1c70e4f644ac3731628c1577) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump drizzle-orm

- [`635603d`](https://github.com/ChainFuse/packages/commit/635603d00a50d30342d2c8d58e7798770d5e227c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump esbuild

- [`153d3de`](https://github.com/ChainFuse/packages/commit/153d3de06d9f166a11812c60be3ef92af764957d) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump form-data

- [`878c6ca`](https://github.com/ChainFuse/packages/commit/878c6ca7051a2eff0006f4d023718bc0dcdd3a87) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @discordjs/rest, undici

- [`0848a0a`](https://github.com/ChainFuse/packages/commit/0848a0ac3ab3343db408303a846aeac0ceae8d71) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump sigstore

- [`378bf38`](https://github.com/ChainFuse/packages/commit/378bf382671cb15d6b908fef577f4aa1138e0bae) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @sigstore/core

- [`826ce68`](https://github.com/ChainFuse/packages/commit/826ce68e57caf7b6c3ceb8afdfa438086e08d94a) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @sigstore/verify

- [`32d6e8d`](https://github.com/ChainFuse/packages/commit/32d6e8d9bddd4a2ad11f4703dfa847860455eaf5) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump tsx

- [`4417a1d`](https://github.com/ChainFuse/packages/commit/4417a1d2a7f7a3cf7f97d726e3f7ce6caf90228e) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`f0e56e1`](https://github.com/ChainFuse/packages/commit/f0e56e189d58eb6e991ac1fd6dfb77a7edd356f8) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump uuid

- Updated dependencies [[`cf983d9`](https://github.com/ChainFuse/packages/commit/cf983d9607eb512496ced931b6104116db50d6c1), [`cb90346`](https://github.com/ChainFuse/packages/commit/cb90346d6622ec7dc05636c76d3b62c8d9eda42f), [`076efa7`](https://github.com/ChainFuse/packages/commit/076efa7fc20a673ef72f2e2a65865c67675c6301), [`b488874`](https://github.com/ChainFuse/packages/commit/b4888748875c580f1c70e4f644ac3731628c1577), [`635603d`](https://github.com/ChainFuse/packages/commit/635603d00a50d30342d2c8d58e7798770d5e227c), [`153d3de`](https://github.com/ChainFuse/packages/commit/153d3de06d9f166a11812c60be3ef92af764957d), [`878c6ca`](https://github.com/ChainFuse/packages/commit/878c6ca7051a2eff0006f4d023718bc0dcdd3a87), [`0848a0a`](https://github.com/ChainFuse/packages/commit/0848a0ac3ab3343db408303a846aeac0ceae8d71), [`378bf38`](https://github.com/ChainFuse/packages/commit/378bf382671cb15d6b908fef577f4aa1138e0bae), [`826ce68`](https://github.com/ChainFuse/packages/commit/826ce68e57caf7b6c3ceb8afdfa438086e08d94a), [`32d6e8d`](https://github.com/ChainFuse/packages/commit/32d6e8d9bddd4a2ad11f4703dfa847860455eaf5), [`4417a1d`](https://github.com/ChainFuse/packages/commit/4417a1d2a7f7a3cf7f97d726e3f7ce6caf90228e), [`f0e56e1`](https://github.com/ChainFuse/packages/commit/f0e56e189d58eb6e991ac1fd6dfb77a7edd356f8)]:
    - @chainfuse/types@4.2.32

## 5.0.5

### Patch Changes

- [#1016](https://github.com/ChainFuse/packages/pull/1016) [`ee6ac70`](https://github.com/ChainFuse/packages/commit/ee6ac706dc5f322c9a36aceaf9733e0108f4fe03) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, openai

- [#1017](https://github.com/ChainFuse/packages/pull/1017) [`3e319ca`](https://github.com/ChainFuse/packages/commit/3e319ca0c8f53188d7a92b3e7951fd4430d4234d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump eslint, typescript-eslint

- [#1007](https://github.com/ChainFuse/packages/pull/1007) [`1d68ee6`](https://github.com/ChainFuse/packages/commit/1d68ee6e25439db9ed9f53c54522c02bd602f80d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tmp

- [#1019](https://github.com/ChainFuse/packages/pull/1019) [`780246c`](https://github.com/ChainFuse/packages/commit/780246c0d50aa106194b91ed8e80c60605ad25b0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#1020](https://github.com/ChainFuse/packages/pull/1020) [`4b6c1f2`](https://github.com/ChainFuse/packages/commit/4b6c1f2e2a60de50f6f40f23fde7db89ead9be00) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types, @types/node

- Updated dependencies [[`ee6ac70`](https://github.com/ChainFuse/packages/commit/ee6ac706dc5f322c9a36aceaf9733e0108f4fe03), [`3e319ca`](https://github.com/ChainFuse/packages/commit/3e319ca0c8f53188d7a92b3e7951fd4430d4234d), [`1d68ee6`](https://github.com/ChainFuse/packages/commit/1d68ee6e25439db9ed9f53c54522c02bd602f80d), [`780246c`](https://github.com/ChainFuse/packages/commit/780246c0d50aa106194b91ed8e80c60605ad25b0), [`4b6c1f2`](https://github.com/ChainFuse/packages/commit/4b6c1f2e2a60de50f6f40f23fde7db89ead9be00)]:
    - @chainfuse/types@4.2.31

## 5.0.4

### Patch Changes

- [#999](https://github.com/ChainFuse/packages/pull/999) [`9206c34`](https://github.com/ChainFuse/packages/commit/9206c3497eb76f7200232532fd05f24561866b11) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#1000](https://github.com/ChainFuse/packages/pull/1000) [`9ba23aa`](https://github.com/ChainFuse/packages/commit/9ba23aa00acbdf7bf0357a86d5f2cafba2c61cae) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#1001](https://github.com/ChainFuse/packages/pull/1001) [`3a8c793`](https://github.com/ChainFuse/packages/commit/3a8c79337a234aef9339e595756d56ab805b34c4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [`1445d67`](https://github.com/ChainFuse/packages/commit/1445d674c8ca4a5102fc0274af80b6aa5abc2b59) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump drizzle-orm

- [#1003](https://github.com/ChainFuse/packages/pull/1003) [`0521caf`](https://github.com/ChainFuse/packages/commit/0521cafbbe9e34db1bbe791e774f62b9e9861e63) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`9206c34`](https://github.com/ChainFuse/packages/commit/9206c3497eb76f7200232532fd05f24561866b11), [`9ba23aa`](https://github.com/ChainFuse/packages/commit/9ba23aa00acbdf7bf0357a86d5f2cafba2c61cae), [`3a8c793`](https://github.com/ChainFuse/packages/commit/3a8c79337a234aef9339e595756d56ab805b34c4), [`1445d67`](https://github.com/ChainFuse/packages/commit/1445d674c8ca4a5102fc0274af80b6aa5abc2b59), [`0521caf`](https://github.com/ChainFuse/packages/commit/0521cafbbe9e34db1bbe791e774f62b9e9861e63)]:
    - @chainfuse/types@4.2.30

## 5.0.3

### Patch Changes

- [`d407155`](https://github.com/ChainFuse/packages/commit/d40715525b5e1ea50b096155ba678c27628e0ae9) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Catch error from JIT logging

## 5.0.2

### Patch Changes

- [`d9fe956`](https://github.com/ChainFuse/packages/commit/d9fe95613a0e5eb42de54929765928ba5a3668d8) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): JIT create diagnostic channels for logging

- [#992](https://github.com/ChainFuse/packages/pull/992) [`08b09a0`](https://github.com/ChainFuse/packages/commit/08b09a0a164d902fb2286ec2b14e3755a92d7d60) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#993](https://github.com/ChainFuse/packages/pull/993) [`b4bc472`](https://github.com/ChainFuse/packages/commit/b4bc472df6e9ac9d6924c08dec7cf9e4e816edc2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`08b09a0`](https://github.com/ChainFuse/packages/commit/08b09a0a164d902fb2286ec2b14e3755a92d7d60), [`b4bc472`](https://github.com/ChainFuse/packages/commit/b4bc472df6e9ac9d6924c08dec7cf9e4e816edc2)]:
    - @chainfuse/types@4.2.29

## 5.0.1

### Patch Changes

- [#986](https://github.com/ChainFuse/packages/pull/986) [`f0de973`](https://github.com/ChainFuse/packages/commit/f0de973f258988519aa058a4117a0910e0a9360f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, openai

- [#987](https://github.com/ChainFuse/packages/pull/987) [`0d5b2f0`](https://github.com/ChainFuse/packages/commit/0d5b2f06d3505602e8322eecf3306fe473be8536) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#988](https://github.com/ChainFuse/packages/pull/988) [`1b369ec`](https://github.com/ChainFuse/packages/commit/1b369ec298e1a40816f8bfc3f4c52f83a0f74862) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump eslint, typescript-eslint

- [#989](https://github.com/ChainFuse/packages/pull/989) [`696705d`](https://github.com/ChainFuse/packages/commit/696705d802f6aad98fc3f0d1c255d01b8a5e4431) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump tsx

- [#990](https://github.com/ChainFuse/packages/pull/990) [`b29ee2a`](https://github.com/ChainFuse/packages/commit/b29ee2a122dbf2d77849294a4ed52046f84b8a79) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`971edd3`](https://github.com/ChainFuse/packages/commit/971edd33a293341ccbb374beeb17e77691a80748) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Upgrade drizzle to 1.x

- Updated dependencies [[`f0de973`](https://github.com/ChainFuse/packages/commit/f0de973f258988519aa058a4117a0910e0a9360f), [`0d5b2f0`](https://github.com/ChainFuse/packages/commit/0d5b2f06d3505602e8322eecf3306fe473be8536), [`1b369ec`](https://github.com/ChainFuse/packages/commit/1b369ec298e1a40816f8bfc3f4c52f83a0f74862), [`696705d`](https://github.com/ChainFuse/packages/commit/696705d802f6aad98fc3f0d1c255d01b8a5e4431), [`b29ee2a`](https://github.com/ChainFuse/packages/commit/b29ee2a122dbf2d77849294a4ed52046f84b8a79)]:
    - @chainfuse/types@4.2.28

## 5.0.0

### Major Changes

- [`5fc1db5`](https://github.com/ChainFuse/packages/commit/5fc1db5f2152d046fec718c5dc9ab3e0e48dd6aa) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump cloudflare

### Patch Changes

- [`72064fc`](https://github.com/ChainFuse/packages/commit/72064fcb25b90b9a6cf082cd900ac137738bbd2c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai, workers-ai-provider

- [`6cbc933`](https://github.com/ChainFuse/packages/commit/6cbc933ed3e5c7c57a30b0b8073cb4c247e65646) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`72064fc`](https://github.com/ChainFuse/packages/commit/72064fcb25b90b9a6cf082cd900ac137738bbd2c), [`5fc1db5`](https://github.com/ChainFuse/packages/commit/5fc1db5f2152d046fec718c5dc9ab3e0e48dd6aa), [`6cbc933`](https://github.com/ChainFuse/packages/commit/6cbc933ed3e5c7c57a30b0b8073cb4c247e65646)]:
    - @chainfuse/types@4.2.27

## 4.5.3

### Patch Changes

- [#966](https://github.com/ChainFuse/packages/pull/966) [`a805dca`](https://github.com/ChainFuse/packages/commit/a805dca65283427520f47ef0eeb2bba8620a0829) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, @ai-sdk/provider, ai, openai, workers-ai-provider

- [#965](https://github.com/ChainFuse/packages/pull/965) [`5839e8f`](https://github.com/ChainFuse/packages/commit/5839e8fc1caa6b93d55fc604e1b5494d277a06f9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump axios

- [#967](https://github.com/ChainFuse/packages/pull/967) [`bf7a18e`](https://github.com/ChainFuse/packages/commit/bf7a18e2535cf5e7a71b052df315ecb2d9ab212e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump eslint, typescript-eslint

- [#972](https://github.com/ChainFuse/packages/pull/972) [`dc4ac7b`](https://github.com/ChainFuse/packages/commit/dc4ac7b5c1ddc99c463cbe7e098b4e6bed8a20c3) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump ip-address

- [#968](https://github.com/ChainFuse/packages/pull/968) [`e789656`](https://github.com/ChainFuse/packages/commit/e789656581af54ce7319eacac07ebfb974b8576e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @changesets/changelog-github

- [#969](https://github.com/ChainFuse/packages/pull/969) [`2a8aa2f`](https://github.com/ChainFuse/packages/commit/2a8aa2ff46a70fda7d4558b69ea54ca05327b6b0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#970](https://github.com/ChainFuse/packages/pull/970) [`a7baa68`](https://github.com/ChainFuse/packages/commit/a7baa68a3e69dc14ed8c1c1c23ffb84d8fc8b213) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump zod

- Updated dependencies [[`a805dca`](https://github.com/ChainFuse/packages/commit/a805dca65283427520f47ef0eeb2bba8620a0829), [`5839e8f`](https://github.com/ChainFuse/packages/commit/5839e8fc1caa6b93d55fc604e1b5494d277a06f9), [`bf7a18e`](https://github.com/ChainFuse/packages/commit/bf7a18e2535cf5e7a71b052df315ecb2d9ab212e), [`dc4ac7b`](https://github.com/ChainFuse/packages/commit/dc4ac7b5c1ddc99c463cbe7e098b4e6bed8a20c3), [`e789656`](https://github.com/ChainFuse/packages/commit/e789656581af54ce7319eacac07ebfb974b8576e), [`2a8aa2f`](https://github.com/ChainFuse/packages/commit/2a8aa2ff46a70fda7d4558b69ea54ca05327b6b0), [`a7baa68`](https://github.com/ChainFuse/packages/commit/a7baa68a3e69dc14ed8c1c1c23ffb84d8fc8b213)]:
    - @chainfuse/types@4.2.26

## 4.5.2

### Patch Changes

- [#951](https://github.com/ChainFuse/packages/pull/951) [`6b06426`](https://github.com/ChainFuse/packages/commit/6b06426251082e5cbd4f1db9a878aa1091037613) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @actions/core

- [#950](https://github.com/ChainFuse/packages/pull/950) [`e1b630d`](https://github.com/ChainFuse/packages/commit/e1b630d6824dffcd6f848054067df6f8222e5f31) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#954](https://github.com/ChainFuse/packages/pull/954) [`176496b`](https://github.com/ChainFuse/packages/commit/176496b9193530bdc1f64233a165b9a0289ee666) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump uuid

- Updated dependencies [[`6b06426`](https://github.com/ChainFuse/packages/commit/6b06426251082e5cbd4f1db9a878aa1091037613), [`e1b630d`](https://github.com/ChainFuse/packages/commit/e1b630d6824dffcd6f848054067df6f8222e5f31), [`176496b`](https://github.com/ChainFuse/packages/commit/176496b9193530bdc1f64233a165b9a0289ee666)]:
    - @chainfuse/types@4.2.25

## 4.5.1

### Patch Changes

- [#942](https://github.com/ChainFuse/packages/pull/942) [`5fcdc91`](https://github.com/ChainFuse/packages/commit/5fcdc91f3e83b7f7f481538a6188499979c3e14b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/google, ai, workers-ai-provider

- [#944](https://github.com/ChainFuse/packages/pull/944) [`346d72c`](https://github.com/ChainFuse/packages/commit/346d72cf6d871665115cee7207b41ba0d693dce9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump eslint, prettier, typescript-eslint

- [#945](https://github.com/ChainFuse/packages/pull/945) [`caa7378`](https://github.com/ChainFuse/packages/commit/caa737806d4d0ba3672c425847745965aeb7a54c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @changesets/cli

- [#946](https://github.com/ChainFuse/packages/pull/946) [`42b9f41`](https://github.com/ChainFuse/packages/commit/42b9f41c4cf9abc7cb5be48d6c065c62528a276f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript

- [#948](https://github.com/ChainFuse/packages/pull/948) [`e434c66`](https://github.com/ChainFuse/packages/commit/e434c66344b101f46c9f765907ccc70cf4548ee4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`5fcdc91`](https://github.com/ChainFuse/packages/commit/5fcdc91f3e83b7f7f481538a6188499979c3e14b), [`346d72c`](https://github.com/ChainFuse/packages/commit/346d72cf6d871665115cee7207b41ba0d693dce9), [`caa7378`](https://github.com/ChainFuse/packages/commit/caa737806d4d0ba3672c425847745965aeb7a54c), [`42b9f41`](https://github.com/ChainFuse/packages/commit/42b9f41c4cf9abc7cb5be48d6c065c62528a276f), [`e434c66`](https://github.com/ChainFuse/packages/commit/e434c66344b101f46c9f765907ccc70cf4548ee4)]:
    - @chainfuse/types@4.2.24

## 4.5.0

### Minor Changes

- [`815840c`](https://github.com/ChainFuse/packages/commit/815840cd899554f0084d62ad7d7a67565758f6b5) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Drop `SQLCache` export from trunk file to fix vite build issues

- [`d3cf777`](https://github.com/ChainFuse/packages/commit/d3cf7772dc6d9db0a80a5e5d4cad3b84412746ef) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): For `SQLCache` switch logging over to `node:diagnostics_channel` from `console.*`

### Patch Changes

- [`cea28b9`](https://github.com/ChainFuse/packages/commit/cea28b940c4ae180e233329bd8648120386ac20f) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Always delete malformed cached requests

- [#939](https://github.com/ChainFuse/packages/pull/939) [`6f3cec8`](https://github.com/ChainFuse/packages/commit/6f3cec8341b6e1f9f13eb00e9910bf15b445b292) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#930](https://github.com/ChainFuse/packages/pull/930) [`b550ca8`](https://github.com/ChainFuse/packages/commit/b550ca8c088c28a4dfd6676cdeed6eb6c84cb637) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump axios

- [#933](https://github.com/ChainFuse/packages/pull/933) [`89ca3c0`](https://github.com/ChainFuse/packages/commit/89ca3c069fcbb84c72f0e8a6dffbfdae036625fa) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump prettier, typescript-eslint

- [#940](https://github.com/ChainFuse/packages/pull/940) [`0e4cd19`](https://github.com/ChainFuse/packages/commit/0e4cd19f7d945a10c1e125abfd72ebf57028096b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump follow-redirects

- [#935](https://github.com/ChainFuse/packages/pull/935) [`28a339b`](https://github.com/ChainFuse/packages/commit/28a339bd6fa56eb36c351f02172bbbb81b31fb00) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [`92836a4`](https://github.com/ChainFuse/packages/commit/92836a4eda30fb1710cebb819087720b8e666be8) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Support ISO datetime in `cachePurge` in `SQLCache` parameters

- Updated dependencies [[`6f3cec8`](https://github.com/ChainFuse/packages/commit/6f3cec8341b6e1f9f13eb00e9910bf15b445b292), [`b550ca8`](https://github.com/ChainFuse/packages/commit/b550ca8c088c28a4dfd6676cdeed6eb6c84cb637), [`89ca3c0`](https://github.com/ChainFuse/packages/commit/89ca3c069fcbb84c72f0e8a6dffbfdae036625fa), [`0e4cd19`](https://github.com/ChainFuse/packages/commit/0e4cd19f7d945a10c1e125abfd72ebf57028096b), [`28a339b`](https://github.com/ChainFuse/packages/commit/28a339bd6fa56eb36c351f02172bbbb81b31fb00), [`f594335`](https://github.com/ChainFuse/packages/commit/f594335d27c4d5b3bb34e226d4cc65d0c551415b)]:
    - @chainfuse/types@4.2.23

## 4.4.8

### Patch Changes

- [`5a9b259`](https://github.com/ChainFuse/packages/commit/5a9b25923aba07a1152408b5a27539ab2ef017f2) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Make logging in `SQLCache` optional

- [`22227a2`](https://github.com/ChainFuse/packages/commit/22227a2cc14b3ea35622c3fbb8bcc77db0ba728b) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [`c649e9b`](https://github.com/ChainFuse/packages/commit/c649e9b346b5b9d6fa8d4ad993da74776281eb6f) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump brace-expansion

- [`0708485`](https://github.com/ChainFuse/packages/commit/0708485b6fb231128d5ee0d5ac3c6cc93ab60986) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump eslint, typescript-eslint

- [`c44498c`](https://github.com/ChainFuse/packages/commit/c44498c241255884af9802118ad8c75041ba2f91) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump drizzle-orm

- [`e7e2b5b`](https://github.com/ChainFuse/packages/commit/e7e2b5b67041c546524fd1ed37538534a5b9198f) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump handlebars

- [`bfeddcb`](https://github.com/ChainFuse/packages/commit/bfeddcb03b671ebaeb69dbb1e325276a94d1110c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump picomatch, picomatch

- [`b71b917`](https://github.com/ChainFuse/packages/commit/b71b9178326fb379b52c732d0076823c32772d36) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`2bd89b7`](https://github.com/ChainFuse/packages/commit/2bd89b7a1b09b30d66a3d6dee54002473f787424) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump validator

- [`576a13d`](https://github.com/ChainFuse/packages/commit/576a13d57a8d7a378ced5bc42df3ecac9941a77f) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump yaml

- [`8d7745d`](https://github.com/ChainFuse/packages/commit/8d7745dbcdda5d4ad6baa3d7dcfaada284ff0257) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Trim construtor inputs on `SQLCache`

- Updated dependencies [[`22227a2`](https://github.com/ChainFuse/packages/commit/22227a2cc14b3ea35622c3fbb8bcc77db0ba728b), [`c649e9b`](https://github.com/ChainFuse/packages/commit/c649e9b346b5b9d6fa8d4ad993da74776281eb6f), [`0708485`](https://github.com/ChainFuse/packages/commit/0708485b6fb231128d5ee0d5ac3c6cc93ab60986), [`c44498c`](https://github.com/ChainFuse/packages/commit/c44498c241255884af9802118ad8c75041ba2f91), [`e7e2b5b`](https://github.com/ChainFuse/packages/commit/e7e2b5b67041c546524fd1ed37538534a5b9198f), [`bfeddcb`](https://github.com/ChainFuse/packages/commit/bfeddcb03b671ebaeb69dbb1e325276a94d1110c), [`b71b917`](https://github.com/ChainFuse/packages/commit/b71b9178326fb379b52c732d0076823c32772d36), [`2bd89b7`](https://github.com/ChainFuse/packages/commit/2bd89b7a1b09b30d66a3d6dee54002473f787424), [`576a13d`](https://github.com/ChainFuse/packages/commit/576a13d57a8d7a378ced5bc42df3ecac9941a77f)]:
    - @chainfuse/types@4.2.22

## 4.4.7

### Patch Changes

- [#905](https://github.com/ChainFuse/packages/pull/905) [`292485d`](https://github.com/ChainFuse/packages/commit/292485d4338efb29bb800ab6c1b430b4d1f9c33b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, workers-ai-provider

- [#906](https://github.com/ChainFuse/packages/pull/906) [`0975848`](https://github.com/ChainFuse/packages/commit/097584809f2f5f59c936090dd999861fac0ac842) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript-eslint

- [#907](https://github.com/ChainFuse/packages/pull/907) [`4d59db1`](https://github.com/ChainFuse/packages/commit/4d59db1212b79a98401deec4a9707b6f8caf8072) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @discordjs/rest

- Updated dependencies [[`292485d`](https://github.com/ChainFuse/packages/commit/292485d4338efb29bb800ab6c1b430b4d1f9c33b), [`0975848`](https://github.com/ChainFuse/packages/commit/097584809f2f5f59c936090dd999861fac0ac842), [`4d59db1`](https://github.com/ChainFuse/packages/commit/4d59db1212b79a98401deec4a9707b6f8caf8072)]:
    - @chainfuse/types@4.2.21

## 4.4.6

### Patch Changes

- [#899](https://github.com/ChainFuse/packages/pull/899) [`0bd6fea`](https://github.com/ChainFuse/packages/commit/0bd6fea4d190ab3000ad91c9be77d154b7d5aa2b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/identity, @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [#900](https://github.com/ChainFuse/packages/pull/900) [`aff6b1b`](https://github.com/ChainFuse/packages/commit/aff6b1b78fb9b312bccb0e32efc0d354e858f8ef) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump eslint, typescript-eslint

- [#892](https://github.com/ChainFuse/packages/pull/892) [`2e901ac`](https://github.com/ChainFuse/packages/commit/2e901ac5b6780bf1ea934a6a62686d1113fa0382) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump flatted

- [#901](https://github.com/ChainFuse/packages/pull/901) [`1383743`](https://github.com/ChainFuse/packages/commit/1383743de438a9f19339be24ea5c259d967f2905) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @changesets/changelog-github, @changesets/cli, lerna

- [#886](https://github.com/ChainFuse/packages/pull/886) [`c5453f9`](https://github.com/ChainFuse/packages/commit/c5453f907309c53aa457a9637826b93a39455e07) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump strip-ansi

- [#902](https://github.com/ChainFuse/packages/pull/902) [`fe4ef47`](https://github.com/ChainFuse/packages/commit/fe4ef474d597c6c9b9a254290fb8730231cdfe01) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#891](https://github.com/ChainFuse/packages/pull/891) [`478e328`](https://github.com/ChainFuse/packages/commit/478e3281e3740647f79971cac1cad09a3c149289) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump undici

- Updated dependencies [[`0bd6fea`](https://github.com/ChainFuse/packages/commit/0bd6fea4d190ab3000ad91c9be77d154b7d5aa2b), [`aff6b1b`](https://github.com/ChainFuse/packages/commit/aff6b1b78fb9b312bccb0e32efc0d354e858f8ef), [`2e901ac`](https://github.com/ChainFuse/packages/commit/2e901ac5b6780bf1ea934a6a62686d1113fa0382), [`1383743`](https://github.com/ChainFuse/packages/commit/1383743de438a9f19339be24ea5c259d967f2905), [`c5453f9`](https://github.com/ChainFuse/packages/commit/c5453f907309c53aa457a9637826b93a39455e07), [`fe4ef47`](https://github.com/ChainFuse/packages/commit/fe4ef474d597c6c9b9a254290fb8730231cdfe01), [`478e328`](https://github.com/ChainFuse/packages/commit/478e3281e3740647f79971cac1cad09a3c149289)]:
    - @chainfuse/types@4.2.20

## 4.4.5

### Patch Changes

- [#874](https://github.com/ChainFuse/packages/pull/874) [`665b23e`](https://github.com/ChainFuse/packages/commit/665b23ee7f3baaf979d435740942c880fae66147) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump ai

- [`b13f040`](https://github.com/ChainFuse/packages/commit/b13f04077c67e082a4fac231f9a82797c8135e15) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @eslint/js, eslint, typescript-eslint

- [#870](https://github.com/ChainFuse/packages/pull/870) [`e89d948`](https://github.com/ChainFuse/packages/commit/e89d94895fcde01f618cae80b55f55f7f0c2a2f7) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`665b23e`](https://github.com/ChainFuse/packages/commit/665b23ee7f3baaf979d435740942c880fae66147), [`b13f040`](https://github.com/ChainFuse/packages/commit/b13f04077c67e082a4fac231f9a82797c8135e15), [`e89d948`](https://github.com/ChainFuse/packages/commit/e89d94895fcde01f618cae80b55f55f7f0c2a2f7)]:
    - @chainfuse/types@4.2.19

## 4.4.4

### Patch Changes

- [`bf97546`](https://github.com/ChainFuse/packages/commit/bf9754606047edbda3a552df6f28084578b55afa) Thanks [@demosjarco](https://github.com/demosjarco)! - Fix lock file desync

- Updated dependencies [[`bf97546`](https://github.com/ChainFuse/packages/commit/bf9754606047edbda3a552df6f28084578b55afa)]:
    - @chainfuse/types@4.2.18

## 4.4.3

### Patch Changes

- [`7eaa8ce`](https://github.com/ChainFuse/packages/commit/7eaa8ced5ca9343a129c8a969406ad6387131ead) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, @ai-sdk/provider, ai, workers-ai-provider, openai

- [`0ae7fad`](https://github.com/ChainFuse/packages/commit/0ae7fadff52f0f63b977fa90fc2340681de8c803) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @cloudflare/workers-types

- [`4f2a471`](https://github.com/ChainFuse/packages/commit/4f2a4711f9832466e98d1b799857d1cddb693d4a) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add jitter backoff and retry helper

- Updated dependencies [[`7eaa8ce`](https://github.com/ChainFuse/packages/commit/7eaa8ced5ca9343a129c8a969406ad6387131ead), [`0ae7fad`](https://github.com/ChainFuse/packages/commit/0ae7fadff52f0f63b977fa90fc2340681de8c803), [`25fb787`](https://github.com/ChainFuse/packages/commit/25fb7879b30ba2a7a2d13b679e9cec8ef35e64fb), [`3792ebd`](https://github.com/ChainFuse/packages/commit/3792ebd9c7e6a8cd09e004b5793132ee75788e84)]:
    - @chainfuse/types@4.2.17

## 4.4.2

### Patch Changes

- [`b75f174`](https://github.com/ChainFuse/packages/commit/b75f1744a98f024f9dd4c82f6d111f5adcc5b0f0) Thanks [@demosjarco](https://github.com/demosjarco)! - (fix): Fix package lockfile desync

- Updated dependencies [[`b75f174`](https://github.com/ChainFuse/packages/commit/b75f1744a98f024f9dd4c82f6d111f5adcc5b0f0)]:
    - @chainfuse/types@4.2.14

## 4.4.1

### Patch Changes

- [`26ae834`](https://github.com/ChainFuse/packages/commit/26ae834f8b542daed4930ca14c3f52377143e9f5) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @actions/core

- [#853](https://github.com/ChainFuse/packages/pull/853) [`85275b1`](https://github.com/ChainFuse/packages/commit/85275b1f4a4c01008a421c1f0d1560ebfba9b807) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/openai-compatible, ai, openai

- [#849](https://github.com/ChainFuse/packages/pull/849) [`6d1c670`](https://github.com/ChainFuse/packages/commit/6d1c67010e36b3cdc9ddd7aea49309eb1041aa3a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump axios

- [#845](https://github.com/ChainFuse/packages/pull/845) [`d379620`](https://github.com/ChainFuse/packages/commit/d37962054a5810ecd3e66980875985ed183979ac) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#850](https://github.com/ChainFuse/packages/pull/850) [`7faf529`](https://github.com/ChainFuse/packages/commit/7faf52997c22266907cc7ec37a8f2a56059f1a1f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#846](https://github.com/ChainFuse/packages/pull/846) [`8939b80`](https://github.com/ChainFuse/packages/commit/8939b800c434c4f559f1ef49a103c16e591a8ef6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`26ae834`](https://github.com/ChainFuse/packages/commit/26ae834f8b542daed4930ca14c3f52377143e9f5), [`85275b1`](https://github.com/ChainFuse/packages/commit/85275b1f4a4c01008a421c1f0d1560ebfba9b807), [`6d1c670`](https://github.com/ChainFuse/packages/commit/6d1c67010e36b3cdc9ddd7aea49309eb1041aa3a), [`d379620`](https://github.com/ChainFuse/packages/commit/d37962054a5810ecd3e66980875985ed183979ac), [`7faf529`](https://github.com/ChainFuse/packages/commit/7faf52997c22266907cc7ec37a8f2a56059f1a1f), [`8939b80`](https://github.com/ChainFuse/packages/commit/8939b800c434c4f559f1ef49a103c16e591a8ef6)]:
    - @chainfuse/types@4.2.13

## 4.4.0

### Minor Changes

- [`19af2d7`](https://github.com/ChainFuse/packages/commit/19af2d76a1a731df3bfa401af037642fecc39b0e) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(deprecated): Remove Cloudflare Worker metadata helpers

### Patch Changes

- [#843](https://github.com/ChainFuse/packages/pull/843) [`95a566f`](https://github.com/ChainFuse/packages/commit/95a566fdbfcf79a36bc9eba0adace6a52d85cdfb) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @isaacs/brace-expansion

- [#840](https://github.com/ChainFuse/packages/pull/840) [`d824e62`](https://github.com/ChainFuse/packages/commit/d824e623f9facbb1dbfc67892bd573271c3aead2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`95a566f`](https://github.com/ChainFuse/packages/commit/95a566fdbfcf79a36bc9eba0adace6a52d85cdfb), [`d824e62`](https://github.com/ChainFuse/packages/commit/d824e623f9facbb1dbfc67892bd573271c3aead2)]:
    - @chainfuse/types@4.2.12

## 4.3.0

### Minor Changes

- [`5ce04e8`](https://github.com/ChainFuse/packages/commit/5ce04e82535f2deb20253c4db38499509072788a) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Refactor DNS Helper to support DoH and DoT

## 4.2.14

### Patch Changes

- [`c7330dd`](https://github.com/ChainFuse/packages/commit/c7330dd881b7971dded217f51eb07c2a7ad3844c) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Update return types for `secretBytes*` methods

- Updated dependencies [[`0df54c3`](https://github.com/ChainFuse/packages/commit/0df54c34572b06e8c48681cf110e4a9eeac19e91), [`e0405c9`](https://github.com/ChainFuse/packages/commit/e0405c9884ad3dba7db7e7323e1a2bd932a2b907)]:
    - @chainfuse/types@4.2.8

## 4.2.13

### Patch Changes

- [#821](https://github.com/ChainFuse/packages/pull/821) [`b575fc6`](https://github.com/ChainFuse/packages/commit/b575fc6cc180667ab4929b1d89d3a62431aa3108) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump prettier, typescript-eslint

- [#823](https://github.com/ChainFuse/packages/pull/823) [`4653867`](https://github.com/ChainFuse/packages/commit/46538677d24474a9f5b2773b52d6a642427647b3) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`b575fc6`](https://github.com/ChainFuse/packages/commit/b575fc6cc180667ab4929b1d89d3a62431aa3108), [`4653867`](https://github.com/ChainFuse/packages/commit/46538677d24474a9f5b2773b52d6a642427647b3), [`c19c103`](https://github.com/ChainFuse/packages/commit/c19c10366c1eb7c7d7957471695445c185fb1f35)]:
    - @chainfuse/types@4.2.7

## 4.2.12

### Patch Changes

- [#814](https://github.com/ChainFuse/packages/pull/814) [`41c7693`](https://github.com/ChainFuse/packages/commit/41c769359688ff920ab0e05d37b4240d66209c85) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump ai

- [#815](https://github.com/ChainFuse/packages/pull/815) [`6009566`](https://github.com/ChainFuse/packages/commit/6009566833de614114a9bf03250a0fd7e4f775dc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`41c7693`](https://github.com/ChainFuse/packages/commit/41c769359688ff920ab0e05d37b4240d66209c85), [`6009566`](https://github.com/ChainFuse/packages/commit/6009566833de614114a9bf03250a0fd7e4f775dc), [`0153f6f`](https://github.com/ChainFuse/packages/commit/0153f6fdcc6c7fba90f203b5168023d994aefd67)]:
    - @chainfuse/types@4.2.6

## 4.2.11

### Patch Changes

- [#812](https://github.com/ChainFuse/packages/pull/812) [`3b6e1d4`](https://github.com/ChainFuse/packages/commit/3b6e1d41a6aadce6f9abf0e97a5859850fcfabc1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @actions/core

- [#809](https://github.com/ChainFuse/packages/pull/809) [`baadb34`](https://github.com/ChainFuse/packages/commit/baadb34501aacb00d68d0326373766e56eda9c54) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump ai

- [#810](https://github.com/ChainFuse/packages/pull/810) [`cdc5dad`](https://github.com/ChainFuse/packages/commit/cdc5dad0f61f608e3edd721b07981eaf158b5982) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#811](https://github.com/ChainFuse/packages/pull/811) [`9e606cc`](https://github.com/ChainFuse/packages/commit/9e606cc6ab66cdb9c981d5217e4f0763546e9d89) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`3b6e1d4`](https://github.com/ChainFuse/packages/commit/3b6e1d41a6aadce6f9abf0e97a5859850fcfabc1), [`baadb34`](https://github.com/ChainFuse/packages/commit/baadb34501aacb00d68d0326373766e56eda9c54), [`cdc5dad`](https://github.com/ChainFuse/packages/commit/cdc5dad0f61f608e3edd721b07981eaf158b5982), [`9e606cc`](https://github.com/ChainFuse/packages/commit/9e606cc6ab66cdb9c981d5217e4f0763546e9d89)]:
    - @chainfuse/types@4.2.5

## 4.2.10

### Patch Changes

- [#806](https://github.com/ChainFuse/packages/pull/806) [`8a2798a`](https://github.com/ChainFuse/packages/commit/8a2798a269a70197e04868a82df0cae8b8185b23) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump @actions/core

- [#802](https://github.com/ChainFuse/packages/pull/802) [`dc98f8e`](https://github.com/ChainFuse/packages/commit/dc98f8e918dadc6df4b176224a6b9588afb58978) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, @ai-sdk/provider, ai, workers-ai-provider, openai

- [#803](https://github.com/ChainFuse/packages/pull/803) [`474ad14`](https://github.com/ChainFuse/packages/commit/474ad144d95f574060340fe335ba26a6203b41db) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#804](https://github.com/ChainFuse/packages/pull/804) [`09c42c6`](https://github.com/ChainFuse/packages/commit/09c42c6ee454c610d91fdc2ef83082ef2a5b77df) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#805](https://github.com/ChainFuse/packages/pull/805) [`30266d1`](https://github.com/ChainFuse/packages/commit/30266d12753996133e55154eb9dc70ac3d68561d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump zod, validator

- Updated dependencies [[`8a2798a`](https://github.com/ChainFuse/packages/commit/8a2798a269a70197e04868a82df0cae8b8185b23), [`dc98f8e`](https://github.com/ChainFuse/packages/commit/dc98f8e918dadc6df4b176224a6b9588afb58978), [`474ad14`](https://github.com/ChainFuse/packages/commit/474ad144d95f574060340fe335ba26a6203b41db), [`09c42c6`](https://github.com/ChainFuse/packages/commit/09c42c6ee454c610d91fdc2ef83082ef2a5b77df), [`30266d1`](https://github.com/ChainFuse/packages/commit/30266d12753996133e55154eb9dc70ac3d68561d)]:
    - @chainfuse/types@4.2.4

## 4.2.9

### Patch Changes

- [`e08d3e9`](https://github.com/ChainFuse/packages/commit/e08d3e92a0d057e494eb7deb58e3ae5e2e6ce5a0) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#785](https://github.com/ChainFuse/packages/pull/785) [`782107b`](https://github.com/ChainFuse/packages/commit/782107b2fd9fd87cbd5aefefc31178ec60c4a773) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#788](https://github.com/ChainFuse/packages/pull/788) [`afe3627`](https://github.com/ChainFuse/packages/commit/afe3627efed8ac51f9fdf092577211c41c102964) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump drizzle-orm

- [#786](https://github.com/ChainFuse/packages/pull/786) [`b879de1`](https://github.com/ChainFuse/packages/commit/b879de1bd418838abc5ac61c0d10079627859cc0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#787](https://github.com/ChainFuse/packages/pull/787) [`15ca178`](https://github.com/ChainFuse/packages/commit/15ca178b9bbe58de02f006e23b29491ae11f961c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump zod

- Updated dependencies [[`e08d3e9`](https://github.com/ChainFuse/packages/commit/e08d3e92a0d057e494eb7deb58e3ae5e2e6ce5a0), [`782107b`](https://github.com/ChainFuse/packages/commit/782107b2fd9fd87cbd5aefefc31178ec60c4a773), [`afe3627`](https://github.com/ChainFuse/packages/commit/afe3627efed8ac51f9fdf092577211c41c102964), [`b879de1`](https://github.com/ChainFuse/packages/commit/b879de1bd418838abc5ac61c0d10079627859cc0), [`15ca178`](https://github.com/ChainFuse/packages/commit/15ca178b9bbe58de02f006e23b29491ae11f961c)]:
    - @chainfuse/types@4.2.2

## 4.2.8

### Patch Changes

- [`e0f2628`](https://github.com/ChainFuse/packages/commit/e0f262839464352c2bbf3d5cb25535400664ccec) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, openai

- [`0f6f3c5`](https://github.com/ChainFuse/packages/commit/0f6f3c5d29ab8ab43db1a827858f11fe662cf069) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump prettier, typescript-eslint

- [`acbdf40`](https://github.com/ChainFuse/packages/commit/acbdf4050f2b078ae1683dcbd6e76dfa8693570e) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump drizzle-orm

- [`a8a4451`](https://github.com/ChainFuse/packages/commit/a8a4451de6e139c34ceb604544716db71f0d07da) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump jws

- [`a679159`](https://github.com/ChainFuse/packages/commit/a679159eb73c4789b290ca83431fee0c85821d33) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`e0f2628`](https://github.com/ChainFuse/packages/commit/e0f262839464352c2bbf3d5cb25535400664ccec), [`0f6f3c5`](https://github.com/ChainFuse/packages/commit/0f6f3c5d29ab8ab43db1a827858f11fe662cf069), [`acbdf40`](https://github.com/ChainFuse/packages/commit/acbdf4050f2b078ae1683dcbd6e76dfa8693570e), [`a8a4451`](https://github.com/ChainFuse/packages/commit/a8a4451de6e139c34ceb604544716db71f0d07da), [`a679159`](https://github.com/ChainFuse/packages/commit/a679159eb73c4789b290ca83431fee0c85821d33), [`1cf787a`](https://github.com/ChainFuse/packages/commit/1cf787a13286b025e5bcb2aef93be97963ac174f), [`39b1a27`](https://github.com/ChainFuse/packages/commit/39b1a276ac3e9970a03fdc9b54b920608135baea)]:
    - @chainfuse/types@4.2.0

## 4.2.7

### Patch Changes

- [#762](https://github.com/ChainFuse/packages/pull/762) [`555260e`](https://github.com/ChainFuse/packages/commit/555260e8329e158048a106b5dd1fc39977b6d3c5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#763](https://github.com/ChainFuse/packages/pull/763) [`5f18acc`](https://github.com/ChainFuse/packages/commit/5f18acc00d7875448bf0f3a27f09c078662f394e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump prettier, typescript-eslint

- [#764](https://github.com/ChainFuse/packages/pull/764) [`0ae6a45`](https://github.com/ChainFuse/packages/commit/0ae6a4544601997f7b3a771f9b22a06bb8fb8204) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/changelog-github, @changesets/cli, lerna

- [#765](https://github.com/ChainFuse/packages/pull/765) [`52e9993`](https://github.com/ChainFuse/packages/commit/52e99934f95818b8565c8e4508e326035f830d0f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump tsx

- [#766](https://github.com/ChainFuse/packages/pull/766) [`84b32f5`](https://github.com/ChainFuse/packages/commit/84b32f505d1120971724853eca4861767dafe8fc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`555260e`](https://github.com/ChainFuse/packages/commit/555260e8329e158048a106b5dd1fc39977b6d3c5), [`5f18acc`](https://github.com/ChainFuse/packages/commit/5f18acc00d7875448bf0f3a27f09c078662f394e), [`0ae6a45`](https://github.com/ChainFuse/packages/commit/0ae6a4544601997f7b3a771f9b22a06bb8fb8204), [`52e9993`](https://github.com/ChainFuse/packages/commit/52e99934f95818b8565c8e4508e326035f830d0f), [`84b32f5`](https://github.com/ChainFuse/packages/commit/84b32f505d1120971724853eca4861767dafe8fc)]:
    - @chainfuse/types@4.1.7

## 4.2.6

### Patch Changes

- [#750](https://github.com/ChainFuse/packages/pull/750) [`a6293cb`](https://github.com/ChainFuse/packages/commit/a6293cbffa1abed77974013e959172e3f7e6a314) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/openai

- [#751](https://github.com/ChainFuse/packages/pull/751) [`e73993f`](https://github.com/ChainFuse/packages/commit/e73993faeefc30328b1c30f26b3948051f477bee) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`a6293cb`](https://github.com/ChainFuse/packages/commit/a6293cbffa1abed77974013e959172e3f7e6a314), [`e73993f`](https://github.com/ChainFuse/packages/commit/e73993faeefc30328b1c30f26b3948051f477bee)]:
    - @chainfuse/types@4.1.6

## 4.2.5

### Patch Changes

- [#742](https://github.com/ChainFuse/packages/pull/742) [`e998d82`](https://github.com/ChainFuse/packages/commit/e998d82d7cd36be639898909c727bb368bb88c82) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai

- [`cba1098`](https://github.com/ChainFuse/packages/commit/cba1098f1028374eccb77e276c380e98881d98b7) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump typescript-eslint

- [`b3dd98e`](https://github.com/ChainFuse/packages/commit/b3dd98e1652f0f69a247fada66fd0ce8155f3fd2) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @cloudflare/workers-types

- [`84ab2cf`](https://github.com/ChainFuse/packages/commit/84ab2cf1e02e16cbf6a01f58f11f2f0f4c33425a) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump zod

- Updated dependencies [[`e998d82`](https://github.com/ChainFuse/packages/commit/e998d82d7cd36be639898909c727bb368bb88c82), [`cba1098`](https://github.com/ChainFuse/packages/commit/cba1098f1028374eccb77e276c380e98881d98b7), [`b3dd98e`](https://github.com/ChainFuse/packages/commit/b3dd98e1652f0f69a247fada66fd0ce8155f3fd2), [`84ab2cf`](https://github.com/ChainFuse/packages/commit/84ab2cf1e02e16cbf6a01f58f11f2f0f4c33425a)]:
    - @chainfuse/types@4.1.5

## 4.2.4

### Patch Changes

- [`db4ce76`](https://github.com/ChainFuse/packages/commit/db4ce7679adb99aae49f2220c665d456ec56d6f7) Thanks [@demosjarco](https://github.com/demosjarco)! - fix package dependencies

- Updated dependencies [[`db4ce76`](https://github.com/ChainFuse/packages/commit/db4ce7679adb99aae49f2220c665d456ec56d6f7)]:
    - @chainfuse/types@4.1.4

## 4.2.3

### Patch Changes

- [#732](https://github.com/ChainFuse/packages/pull/732) [`50d8818`](https://github.com/ChainFuse/packages/commit/50d881883ba51129b566e8342325198c20481199) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/arm-cognitiveservices, @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, openai

- [#733](https://github.com/ChainFuse/packages/pull/733) [`e8b6899`](https://github.com/ChainFuse/packages/commit/e8b689905f535da835e55352dd0f406ebaeb5cd6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#734](https://github.com/ChainFuse/packages/pull/734) [`c171dd4`](https://github.com/ChainFuse/packages/commit/c171dd4e8048ca48a9b3582a6c49186a73eb341f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#735](https://github.com/ChainFuse/packages/pull/735) [`459b99f`](https://github.com/ChainFuse/packages/commit/459b99f923fd2a0019cbe9a95cd79a015386109f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types, @types/validator

- Updated dependencies [[`50d8818`](https://github.com/ChainFuse/packages/commit/50d881883ba51129b566e8342325198c20481199), [`e8b6899`](https://github.com/ChainFuse/packages/commit/e8b689905f535da835e55352dd0f406ebaeb5cd6), [`c171dd4`](https://github.com/ChainFuse/packages/commit/c171dd4e8048ca48a9b3582a6c49186a73eb341f), [`459b99f`](https://github.com/ChainFuse/packages/commit/459b99f923fd2a0019cbe9a95cd79a015386109f)]:
    - @chainfuse/types@4.1.3

## 4.2.2

### Patch Changes

- [#720](https://github.com/ChainFuse/packages/pull/720) [`ddc9ee3`](https://github.com/ChainFuse/packages/commit/ddc9ee338716b888d00545706779ea276537c1de) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump ai, openai

- [#721](https://github.com/ChainFuse/packages/pull/721) [`eecb16d`](https://github.com/ChainFuse/packages/commit/eecb16d3bb827223ae3ae5c7950901ba2f92b797) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node, @types/validator

- Updated dependencies [[`ddc9ee3`](https://github.com/ChainFuse/packages/commit/ddc9ee338716b888d00545706779ea276537c1de), [`eecb16d`](https://github.com/ChainFuse/packages/commit/eecb16d3bb827223ae3ae5c7950901ba2f92b797)]:
    - @chainfuse/types@4.1.2

## 4.2.1

### Patch Changes

- [#713](https://github.com/ChainFuse/packages/pull/713) [`6aa172f`](https://github.com/ChainFuse/packages/commit/6aa172f308e80882b6f21e2869607a3b1b208252) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#714](https://github.com/ChainFuse/packages/pull/714) [`54b4038`](https://github.com/ChainFuse/packages/commit/54b403810a522fc26fc01da84c817e2e78ac6aa0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#717](https://github.com/ChainFuse/packages/pull/717) [`f0ebeea`](https://github.com/ChainFuse/packages/commit/f0ebeeafbe99e708726842984e539c69092f90f2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#716](https://github.com/ChainFuse/packages/pull/716) [`b7bad30`](https://github.com/ChainFuse/packages/commit/b7bad30330edb3c090a933aa7f28fb44591302b2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump validator

- Updated dependencies [[`6aa172f`](https://github.com/ChainFuse/packages/commit/6aa172f308e80882b6f21e2869607a3b1b208252), [`54b4038`](https://github.com/ChainFuse/packages/commit/54b403810a522fc26fc01da84c817e2e78ac6aa0), [`f0ebeea`](https://github.com/ChainFuse/packages/commit/f0ebeeafbe99e708726842984e539c69092f90f2), [`b7bad30`](https://github.com/ChainFuse/packages/commit/b7bad30330edb3c090a933aa7f28fb44591302b2)]:
    - @chainfuse/types@4.1.1

## 4.2.0

### Minor Changes

- [`db540ce`](https://github.com/ChainFuse/packages/commit/db540ce136f8966d8672e4ea7b15e860a0141268) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add streaming hash support

### Patch Changes

- [`9f8aadc`](https://github.com/ChainFuse/packages/commit/9f8aadc3b48c6a0c7e45f36758d02d2f91a3c750) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Optimize ETag to use hash streaming if possible

## 4.1.9

### Patch Changes

- [`af54ec1`](https://github.com/ChainFuse/packages/commit/af54ec1bcf98ec65e3c6fe8daff48fc219d8ca8e) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Use `CacheStorageLike` from `types` package

- Updated dependencies [[`637dafa`](https://github.com/ChainFuse/packages/commit/637dafac70200294ffdfd4503fc10edb31040849)]:
    - @chainfuse/types@4.1.0

## 4.1.8

### Patch Changes

- [`9b229ca`](https://github.com/ChainFuse/packages/commit/9b229ca9bfbd8e89699be71f33df7c6a56a8657b) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [`e079ea2`](https://github.com/ChainFuse/packages/commit/e079ea22775da4ae4821317f88fce49ae3d05781) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @types/node, @types/validator

- Updated dependencies [[`9b229ca`](https://github.com/ChainFuse/packages/commit/9b229ca9bfbd8e89699be71f33df7c6a56a8657b), [`e079ea2`](https://github.com/ChainFuse/packages/commit/e079ea22775da4ae4821317f88fce49ae3d05781)]:
    - @chainfuse/types@4.0.9

## 4.1.7

### Patch Changes

- [`fd834fa`](https://github.com/ChainFuse/packages/commit/fd834fa9ece6cd33ac2573dd981bcfc1feae5b54) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): More lax Request types

## 4.1.6

### Patch Changes

- [`afe2d99`](https://github.com/ChainFuse/packages/commit/afe2d99ae246ed066398b4257ceaedd89e015509) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-major): bump @azure/arm-cognitiveservices, @azure/identity, @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [`5606a6e`](https://github.com/ChainFuse/packages/commit/5606a6e9349e225e04728e6aece55d331dff935c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump cloudflare

- [`4c1e3a0`](https://github.com/ChainFuse/packages/commit/4c1e3a02a672d20709f5314578e15423017824f8) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [`1a68d2b`](https://github.com/ChainFuse/packages/commit/1a68d2b77add1a611170ba407392c741175ee3cc) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump drizzle-orm

- [`a101d12`](https://github.com/ChainFuse/packages/commit/a101d12e3739605ca98adfeebbb00f9d79dfdd2d) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump typescript

- [`29bd242`](https://github.com/ChainFuse/packages/commit/29bd242ab9c63cdf713b24e92bf13d9445243151) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`3de9a49`](https://github.com/ChainFuse/packages/commit/3de9a4945e230d51e00c9f78a98b05e1ca51cf14) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump zod, validator

- Updated dependencies [[`afe2d99`](https://github.com/ChainFuse/packages/commit/afe2d99ae246ed066398b4257ceaedd89e015509), [`5606a6e`](https://github.com/ChainFuse/packages/commit/5606a6e9349e225e04728e6aece55d331dff935c), [`4c1e3a0`](https://github.com/ChainFuse/packages/commit/4c1e3a02a672d20709f5314578e15423017824f8), [`1a68d2b`](https://github.com/ChainFuse/packages/commit/1a68d2b77add1a611170ba407392c741175ee3cc), [`a101d12`](https://github.com/ChainFuse/packages/commit/a101d12e3739605ca98adfeebbb00f9d79dfdd2d), [`29bd242`](https://github.com/ChainFuse/packages/commit/29bd242ab9c63cdf713b24e92bf13d9445243151), [`3de9a49`](https://github.com/ChainFuse/packages/commit/3de9a4945e230d51e00c9f78a98b05e1ca51cf14)]:
    - @chainfuse/types@4.0.8

## 4.1.5

### Patch Changes

- [#679](https://github.com/ChainFuse/packages/pull/679) [`4962023`](https://github.com/ChainFuse/packages/commit/49620235c6c8c8bf682cfcba9a66e4f790bef772) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#678](https://github.com/ChainFuse/packages/pull/678) [`c00de93`](https://github.com/ChainFuse/packages/commit/c00de9353555eff674e9d1f9971476f850f4d33b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#676](https://github.com/ChainFuse/packages/pull/676) [`1e5aa20`](https://github.com/ChainFuse/packages/commit/1e5aa20bf924b6de56bfb1aa8c3c26c0c431a7d9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#677](https://github.com/ChainFuse/packages/pull/677) [`43a4244`](https://github.com/ChainFuse/packages/commit/43a42440cf22d26226e1fa2a0fe920487b6e1425) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`4962023`](https://github.com/ChainFuse/packages/commit/49620235c6c8c8bf682cfcba9a66e4f790bef772), [`c00de93`](https://github.com/ChainFuse/packages/commit/c00de9353555eff674e9d1f9971476f850f4d33b), [`1e5aa20`](https://github.com/ChainFuse/packages/commit/1e5aa20bf924b6de56bfb1aa8c3c26c0c431a7d9), [`43a4244`](https://github.com/ChainFuse/packages/commit/43a42440cf22d26226e1fa2a0fe920487b6e1425), [`398d675`](https://github.com/ChainFuse/packages/commit/398d6757c0385a58e9198b464787c80b272fc69d), [`45e6489`](https://github.com/ChainFuse/packages/commit/45e6489e3e4cd79704c09d4829a8b2fd4f677339)]:
    - @chainfuse/types@4.0.5

## 4.1.4

### Patch Changes

- [#672](https://github.com/ChainFuse/packages/pull/672) [`90e67f7`](https://github.com/ChainFuse/packages/commit/90e67f7a6b631a9c011ec395dbedf0650669811b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`96123c0`](https://github.com/ChainFuse/packages/commit/96123c0b4da789456a68bf601f3c2482ab477a7d), [`90e67f7`](https://github.com/ChainFuse/packages/commit/90e67f7a6b631a9c011ec395dbedf0650669811b), [`52b4886`](https://github.com/ChainFuse/packages/commit/52b4886561f2fd18b7c2935364824017cae0c0b2)]:
    - @chainfuse/types@4.0.4

## 4.1.3

### Patch Changes

- [`f7dcc4b`](https://github.com/ChainFuse/packages/commit/f7dcc4b6a2aeb41e05cda1eb4716bb2e78425e2a) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Use `z.lazy()` to make sure default gets executed on trigger rather than on load

## 4.1.2

### Patch Changes

- [`c5fd375`](https://github.com/ChainFuse/packages/commit/c5fd3759d498f172057a7b2608304481cc864d58) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Allow passing in randoms in different forms

- [`5395d9d`](https://github.com/ChainFuse/packages/commit/5395d9d7d50c3ef1f7fc938f15bcdbe46a42a5ac) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Reduce suffix to 40 bits and move the 4 bits to date

- Updated dependencies [[`10920d7`](https://github.com/ChainFuse/packages/commit/10920d7a78380ff92e977b6925a6cc17ca6d1bf4)]:
    - @chainfuse/types@4.0.3

## 4.1.1

### Patch Changes

- [#667](https://github.com/ChainFuse/packages/pull/667) [`7d6ec05`](https://github.com/ChainFuse/packages/commit/7d6ec056ad6d881547520c367f3a5dc3b9945d28) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/azure, @ai-sdk/openai, ai, openai

- [`60c1e6e`](https://github.com/ChainFuse/packages/commit/60c1e6e97f0030caa1c233089284b4642832a357) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Export `SuruId`

- Updated dependencies [[`7d6ec05`](https://github.com/ChainFuse/packages/commit/7d6ec056ad6d881547520c367f3a5dc3b9945d28)]:
    - @chainfuse/types@4.0.2

## 4.1.0

### Minor Changes

- [`39346c9`](https://github.com/ChainFuse/packages/commit/39346c9204bae934639d3b6f1e24611721968896) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add SuruId

- [`62eca25`](https://github.com/ChainFuse/packages/commit/62eca255a09fcf420819174476859096efd02356) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Drop UUIDv8

### Patch Changes

- [#663](https://github.com/ChainFuse/packages/pull/663) [`4b2a653`](https://github.com/ChainFuse/packages/commit/4b2a6536641260519baa3bca9dab263796eab25c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, openai

- [#661](https://github.com/ChainFuse/packages/pull/661) [`6083758`](https://github.com/ChainFuse/packages/commit/6083758828e745dc79ec91d908fc6c698908bfc6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#657](https://github.com/ChainFuse/packages/pull/657) [`09419f7`](https://github.com/ChainFuse/packages/commit/09419f758f60ecdaa2fda033685ee97602eb74f9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#664](https://github.com/ChainFuse/packages/pull/664) [`accb4b1`](https://github.com/ChainFuse/packages/commit/accb4b113bcc509fecf07c2eeaef3d626072cf03) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`4b2a653`](https://github.com/ChainFuse/packages/commit/4b2a6536641260519baa3bca9dab263796eab25c), [`6083758`](https://github.com/ChainFuse/packages/commit/6083758828e745dc79ec91d908fc6c698908bfc6), [`09419f7`](https://github.com/ChainFuse/packages/commit/09419f758f60ecdaa2fda033685ee97602eb74f9), [`accb4b1`](https://github.com/ChainFuse/packages/commit/accb4b113bcc509fecf07c2eeaef3d626072cf03)]:
    - @chainfuse/types@4.0.1

## 4.0.6

### Patch Changes

- [`dec7c00`](https://github.com/ChainFuse/packages/commit/dec7c00c8a8d188df2de3b1bd5cbeec6cca04456) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix zod types import

- Updated dependencies [[`50bb335`](https://github.com/ChainFuse/packages/commit/50bb335af790749ed5b68bdd3e8ce97650a9af37)]:
    - @chainfuse/types@4.0.0

## 4.0.5

### Patch Changes

- [#653](https://github.com/ChainFuse/packages/pull/653) [`f84c876`](https://github.com/ChainFuse/packages/commit/f84c876149e8e7c9ec1751f29e85ce1067ff0dfc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#652](https://github.com/ChainFuse/packages/pull/652) [`24a2d31`](https://github.com/ChainFuse/packages/commit/24a2d31cca2e8895b00c0a9ea7044f569a23c3ab) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#650](https://github.com/ChainFuse/packages/pull/650) [`565bc99`](https://github.com/ChainFuse/packages/commit/565bc996c1324f0379c1881797100dfa2e59aaa5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#651](https://github.com/ChainFuse/packages/pull/651) [`e4c1882`](https://github.com/ChainFuse/packages/commit/e4c18820f61a8e396e275b61d40a3478492add1e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#647](https://github.com/ChainFuse/packages/pull/647) [`4b08675`](https://github.com/ChainFuse/packages/commit/4b086753797569c5076b98687bbffb3099da369a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`f84c876`](https://github.com/ChainFuse/packages/commit/f84c876149e8e7c9ec1751f29e85ce1067ff0dfc), [`24a2d31`](https://github.com/ChainFuse/packages/commit/24a2d31cca2e8895b00c0a9ea7044f569a23c3ab), [`565bc99`](https://github.com/ChainFuse/packages/commit/565bc996c1324f0379c1881797100dfa2e59aaa5), [`e4c1882`](https://github.com/ChainFuse/packages/commit/e4c18820f61a8e396e275b61d40a3478492add1e), [`4b08675`](https://github.com/ChainFuse/packages/commit/4b086753797569c5076b98687bbffb3099da369a), [`3c0a364`](https://github.com/ChainFuse/packages/commit/3c0a364de3b0ffd31a58254bbd36139c200bd14e)]:
    - @chainfuse/types@3.0.8

## 4.0.4

### Patch Changes

- [`ffbcf99`](https://github.com/ChainFuse/packages/commit/ffbcf992f910a3a17c0d7adec0e86219bffc22e5) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Export `replaceByIndex` as a helper

## 4.0.3

### Patch Changes

- [`1934f41`](https://github.com/ChainFuse/packages/commit/1934f41c2818d96e8c9ec36bc94aa702cb2e0178) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Move away from `z.function`

## 4.0.2

### Patch Changes

- [#638](https://github.com/ChainFuse/packages/pull/638) [`2116b25`](https://github.com/ChainFuse/packages/commit/2116b259d8f67dda7bd2d061050318be6dd47551) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(): bump axios

- [`202d6f8`](https://github.com/ChainFuse/packages/commit/202d6f85f97a89b149d0023e1cf368eaf73b2406) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Migrate remaining to `zod/mini`

- [`b5469b6`](https://github.com/ChainFuse/packages/commit/b5469b60c86d48a538436bcce1b5e1e287201eb9) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): add synchronous methods for each method. It's still recommended to use async wherever possible

- Updated dependencies [[`2116b25`](https://github.com/ChainFuse/packages/commit/2116b259d8f67dda7bd2d061050318be6dd47551)]:
    - @chainfuse/types@3.0.5

## 4.0.1

### Patch Changes

- [#630](https://github.com/ChainFuse/packages/pull/630) [`3b6df3c`](https://github.com/ChainFuse/packages/commit/3b6df3cd53a843b0483aff3b949cfa9decd70a0f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/openai, openai

- [#631](https://github.com/ChainFuse/packages/pull/631) [`87f0839`](https://github.com/ChainFuse/packages/commit/87f0839a86d12ef4aab8117d9524b10931c26191) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`3b6df3c`](https://github.com/ChainFuse/packages/commit/3b6df3cd53a843b0483aff3b949cfa9decd70a0f), [`87f0839`](https://github.com/ChainFuse/packages/commit/87f0839a86d12ef4aab8117d9524b10931c26191)]:
    - @chainfuse/types@3.0.1

## 4.0.0

### Major Changes

- [`9cc9616`](https://github.com/ChainFuse/packages/commit/9cc9616abeb7e54f6b3cb00005ab74d7d80c3c5f) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(deprecate): Drop `generateUuid()`

### Patch Changes

- Updated dependencies [[`de2cb27`](https://github.com/ChainFuse/packages/commit/de2cb27eeeb9d00b731ec603991850137e6964e7)]:
    - @chainfuse/types@3.0.0

## 3.6.1

### Patch Changes

- [`acfe0bd`](https://github.com/ChainFuse/packages/commit/acfe0bdd6ace58c02e269da38583e22b6a4e4811) Thanks [@demosjarco](https://github.com/demosjarco)! - buffers(feat): Migrate to `zod/mini` from `zod/v4`

- [`67cb490`](https://github.com/ChainFuse/packages/commit/67cb4904cc8c9f6ed62a37130ea79f4e9a34d872) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Use zod internally in `uuidExtractor()`

- [`ec990d2`](https://github.com/ChainFuse/packages/commit/ec990d279b9693265b8bf392c3fde337ead2dbe3) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Use node native ansi stripper where possible, falling back to `strip-ansi`

- Updated dependencies [[`14284e2`](https://github.com/ChainFuse/packages/commit/14284e284b7abdb20087ac1a47067f71a5e023b4), [`67cb490`](https://github.com/ChainFuse/packages/commit/67cb4904cc8c9f6ed62a37130ea79f4e9a34d872)]:
    - @chainfuse/types@2.12.1

## 3.6.0

### Minor Changes

- [#623](https://github.com/ChainFuse/packages/pull/623) [`e4d4928`](https://github.com/ChainFuse/packages/commit/e4d4928346060bce7fc3b9ca67c97e8416722674) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Added uuid v8 generation

- [#623](https://github.com/ChainFuse/packages/pull/623) [`e4d4928`](https://github.com/ChainFuse/packages/commit/e4d4928346060bce7fc3b9ca67c97e8416722674) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add `uuidExtractor()` to extract content out of uuid7/8

- [#623](https://github.com/ChainFuse/packages/pull/623) [`e4d4928`](https://github.com/ChainFuse/packages/commit/e4d4928346060bce7fc3b9ca67c97e8416722674) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): MIgrate `generateUuid` to `generateUuid7()` to allow for passing in parameters. `generateUuid` will be removed at a later update

- [#623](https://github.com/ChainFuse/packages/pull/623) [`e4d4928`](https://github.com/ChainFuse/packages/commit/e4d4928346060bce7fc3b9ca67c97e8416722674) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add `generateUuid8()`

### Patch Changes

- [`eeab819`](https://github.com/ChainFuse/packages/commit/eeab819974a2478c3a1c9b901214d0bd0b6073f8) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix `base16secret()` generation to properly round up and trim

- [#624](https://github.com/ChainFuse/packages/pull/624) [`2b57609`](https://github.com/ChainFuse/packages/commit/2b57609a68ef0d019fd9d40905d57e2ba170813f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/identity, @ai-sdk/anthropic, ai

- [#627](https://github.com/ChainFuse/packages/pull/627) [`edb1398`](https://github.com/ChainFuse/packages/commit/edb139873393e61b582406a88934ff3585f47ee0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#626](https://github.com/ChainFuse/packages/pull/626) [`2f10cd9`](https://github.com/ChainFuse/packages/commit/2f10cd9e1e19d2c0a3c8ae7334e1475de9a9097d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`13ff814`](https://github.com/ChainFuse/packages/commit/13ff814ff6a9c8d524d241c3b15841c4a94d3948), [`e4d4928`](https://github.com/ChainFuse/packages/commit/e4d4928346060bce7fc3b9ca67c97e8416722674), [`2b57609`](https://github.com/ChainFuse/packages/commit/2b57609a68ef0d019fd9d40905d57e2ba170813f), [`edb1398`](https://github.com/ChainFuse/packages/commit/edb139873393e61b582406a88934ff3585f47ee0), [`2f10cd9`](https://github.com/ChainFuse/packages/commit/2f10cd9e1e19d2c0a3c8ae7334e1475de9a9097d)]:
    - @chainfuse/types@2.12.0

## 3.5.6

### Patch Changes

- [#614](https://github.com/ChainFuse/packages/pull/614) [`5693f1d`](https://github.com/ChainFuse/packages/commit/5693f1d345d89f347fda18f236848633d6c83abd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#615](https://github.com/ChainFuse/packages/pull/615) [`e7c4188`](https://github.com/ChainFuse/packages/commit/e7c4188fb94fc6dcb92907adeda13cbb9dae4022) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump chalk

- [#620](https://github.com/ChainFuse/packages/pull/620) [`a6f94f8`](https://github.com/ChainFuse/packages/commit/a6f94f8968189d616956c8b37e7ff96584e5ce28) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#613](https://github.com/ChainFuse/packages/pull/613) [`444cd6a`](https://github.com/ChainFuse/packages/commit/444cd6a63a8877ab942594c349e3f747abe41c35) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump strip-ansi

- [#611](https://github.com/ChainFuse/packages/pull/611) [`2547cc9`](https://github.com/ChainFuse/packages/commit/2547cc9105bae693f4a4edc32159351e7c4b6edd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`5693f1d`](https://github.com/ChainFuse/packages/commit/5693f1d345d89f347fda18f236848633d6c83abd), [`e7c4188`](https://github.com/ChainFuse/packages/commit/e7c4188fb94fc6dcb92907adeda13cbb9dae4022), [`a6f94f8`](https://github.com/ChainFuse/packages/commit/a6f94f8968189d616956c8b37e7ff96584e5ce28), [`444cd6a`](https://github.com/ChainFuse/packages/commit/444cd6a63a8877ab942594c349e3f747abe41c35), [`2547cc9`](https://github.com/ChainFuse/packages/commit/2547cc9105bae693f4a4edc32159351e7c4b6edd)]:
    - @chainfuse/types@2.11.9

## 3.5.5

### Patch Changes

- [#605](https://github.com/ChainFuse/packages/pull/605) [`71247bc`](https://github.com/ChainFuse/packages/commit/71247bcdd62b466fc4dc8f04814904840d3a1f6e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#607](https://github.com/ChainFuse/packages/pull/607) [`7bb3f3e`](https://github.com/ChainFuse/packages/commit/7bb3f3ec01c7cd41ad729704ac7e057dfbe2bfd6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#606](https://github.com/ChainFuse/packages/pull/606) [`c2ad23c`](https://github.com/ChainFuse/packages/commit/c2ad23c4851ecec50773b8beda54c84b648217af) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types, @types/validator

- [#608](https://github.com/ChainFuse/packages/pull/608) [`d668fa3`](https://github.com/ChainFuse/packages/commit/d668fa3d098e38d468fce8d25c98b3930127f9cd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`71247bc`](https://github.com/ChainFuse/packages/commit/71247bcdd62b466fc4dc8f04814904840d3a1f6e), [`7bb3f3e`](https://github.com/ChainFuse/packages/commit/7bb3f3ec01c7cd41ad729704ac7e057dfbe2bfd6), [`c2ad23c`](https://github.com/ChainFuse/packages/commit/c2ad23c4851ecec50773b8beda54c84b648217af), [`d668fa3`](https://github.com/ChainFuse/packages/commit/d668fa3d098e38d468fce8d25c98b3930127f9cd)]:
    - @chainfuse/types@2.11.8

## 3.5.4

### Patch Changes

- [#601](https://github.com/ChainFuse/packages/pull/601) [`c331e0b`](https://github.com/ChainFuse/packages/commit/c331e0b9836fc4c2119d8eb1df81445e02aeadce) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump ai, openai

- Updated dependencies [[`c331e0b`](https://github.com/ChainFuse/packages/commit/c331e0b9836fc4c2119d8eb1df81445e02aeadce)]:
    - @chainfuse/types@2.11.7

## 3.5.3

### Patch Changes

- [#594](https://github.com/ChainFuse/packages/pull/594) [`91552a3`](https://github.com/ChainFuse/packages/commit/91552a3e8d633f440c5a567002009ec84382f164) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#597](https://github.com/ChainFuse/packages/pull/597) [`e171b99`](https://github.com/ChainFuse/packages/commit/e171b99bec22f126c594701370d9c8f9e4d550fe) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#598](https://github.com/ChainFuse/packages/pull/598) [`5e0b280`](https://github.com/ChainFuse/packages/commit/5e0b280b0f63cf03674dda3158dac4e85fa6f29a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump drizzle-orm

- [#595](https://github.com/ChainFuse/packages/pull/595) [`92ee30d`](https://github.com/ChainFuse/packages/commit/92ee30d25807cbd59a2fd142fabd228aa4961da2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#596](https://github.com/ChainFuse/packages/pull/596) [`ff12dc4`](https://github.com/ChainFuse/packages/commit/ff12dc4c78f35b4c54100c4609a796571167e1b0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#599](https://github.com/ChainFuse/packages/pull/599) [`bac6ede`](https://github.com/ChainFuse/packages/commit/bac6ede316afdd2a6e988289d79d318c564c6ce4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump zod

- Updated dependencies [[`91552a3`](https://github.com/ChainFuse/packages/commit/91552a3e8d633f440c5a567002009ec84382f164), [`e171b99`](https://github.com/ChainFuse/packages/commit/e171b99bec22f126c594701370d9c8f9e4d550fe), [`5e0b280`](https://github.com/ChainFuse/packages/commit/5e0b280b0f63cf03674dda3158dac4e85fa6f29a), [`92ee30d`](https://github.com/ChainFuse/packages/commit/92ee30d25807cbd59a2fd142fabd228aa4961da2), [`ff12dc4`](https://github.com/ChainFuse/packages/commit/ff12dc4c78f35b4c54100c4609a796571167e1b0), [`bac6ede`](https://github.com/ChainFuse/packages/commit/bac6ede316afdd2a6e988289d79d318c564c6ce4)]:
    - @chainfuse/types@2.11.6

## 3.5.2

### Patch Changes

- [#591](https://github.com/ChainFuse/packages/pull/591) [`1af3b78`](https://github.com/ChainFuse/packages/commit/1af3b78317642329a0fe8a6bc81b76302d912cba) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#593](https://github.com/ChainFuse/packages/pull/593) [`f1234d8`](https://github.com/ChainFuse/packages/commit/f1234d850955bfac67d89be0de9bc23827dbb0ec) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @discordjs/rest

- [#589](https://github.com/ChainFuse/packages/pull/589) [`052f7ad`](https://github.com/ChainFuse/packages/commit/052f7ad174711684f9b9e724ab83b15de7072acc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- Updated dependencies [[`1af3b78`](https://github.com/ChainFuse/packages/commit/1af3b78317642329a0fe8a6bc81b76302d912cba), [`f1234d8`](https://github.com/ChainFuse/packages/commit/f1234d850955bfac67d89be0de9bc23827dbb0ec), [`052f7ad`](https://github.com/ChainFuse/packages/commit/052f7ad174711684f9b9e724ab83b15de7072acc)]:
    - @chainfuse/types@2.11.5

## 3.5.1

### Patch Changes

- [#587](https://github.com/ChainFuse/packages/pull/587) [`cbb2ffc`](https://github.com/ChainFuse/packages/commit/cbb2ffc4026cd794c0c2e1e2f87075d504a5c630) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/openai

- [#581](https://github.com/ChainFuse/packages/pull/581) [`61d9cc5`](https://github.com/ChainFuse/packages/commit/61d9cc5b0c3eb45c518c6a1116394c9936693df9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [#585](https://github.com/ChainFuse/packages/pull/585) [`4ded670`](https://github.com/ChainFuse/packages/commit/4ded67016de6fade2ba9d0ed660b1abbb283d640) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump chalk

- [#583](https://github.com/ChainFuse/packages/pull/583) [`97c41c5`](https://github.com/ChainFuse/packages/commit/97c41c5b296599ead5772fab6680b3155e02e396) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#584](https://github.com/ChainFuse/packages/pull/584) [`7a5b460`](https://github.com/ChainFuse/packages/commit/7a5b460f4738b0a29048f35ecd25ff47eb703bf8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#582](https://github.com/ChainFuse/packages/pull/582) [`7de0787`](https://github.com/ChainFuse/packages/commit/7de078731e43ac6382db1091d5fcacdacc4a2735) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- Updated dependencies [[`cbb2ffc`](https://github.com/ChainFuse/packages/commit/cbb2ffc4026cd794c0c2e1e2f87075d504a5c630), [`61d9cc5`](https://github.com/ChainFuse/packages/commit/61d9cc5b0c3eb45c518c6a1116394c9936693df9), [`4ded670`](https://github.com/ChainFuse/packages/commit/4ded67016de6fade2ba9d0ed660b1abbb283d640), [`97c41c5`](https://github.com/ChainFuse/packages/commit/97c41c5b296599ead5772fab6680b3155e02e396), [`7a5b460`](https://github.com/ChainFuse/packages/commit/7a5b460f4738b0a29048f35ecd25ff47eb703bf8), [`7de0787`](https://github.com/ChainFuse/packages/commit/7de078731e43ac6382db1091d5fcacdacc4a2735)]:
    - @chainfuse/types@2.11.4

## 3.5.0

### Minor Changes

- [`ea397aa`](https://github.com/ChainFuse/packages/commit/ea397aac8e02e732d3d78efcbd08aec00033b961) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Change `cfApi` to accept more config beyond logging

### Patch Changes

- [#570](https://github.com/ChainFuse/packages/pull/570) [`a428c8c`](https://github.com/ChainFuse/packages/commit/a428c8c35b341aff2c56edcc5c4a1a1fa1a0637d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#576](https://github.com/ChainFuse/packages/pull/576) [`ea11f80`](https://github.com/ChainFuse/packages/commit/ea11f805dfab82f9c8b5190222384a41f4a26274) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider

- [#573](https://github.com/ChainFuse/packages/pull/573) [`8afdabd`](https://github.com/ChainFuse/packages/commit/8afdabd8c30ace7c271df19032653cdc7886aae6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#571](https://github.com/ChainFuse/packages/pull/571) [`db6bf6f`](https://github.com/ChainFuse/packages/commit/db6bf6f92726d2ec03b72205df344dbbedf4a49b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#577](https://github.com/ChainFuse/packages/pull/577) [`61ac491`](https://github.com/ChainFuse/packages/commit/61ac4911bbbd12acd39926d313ffc5bf2d799fe8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#572](https://github.com/ChainFuse/packages/pull/572) [`954a7d1`](https://github.com/ChainFuse/packages/commit/954a7d1ebffef3f4e93c7c5dbf6431d0e04a6ef0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#574](https://github.com/ChainFuse/packages/pull/574) [`e55bdd3`](https://github.com/ChainFuse/packages/commit/e55bdd3f1aafb2efdc8a0adc21bf12799dff2d69) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`a428c8c`](https://github.com/ChainFuse/packages/commit/a428c8c35b341aff2c56edcc5c4a1a1fa1a0637d), [`ea11f80`](https://github.com/ChainFuse/packages/commit/ea11f805dfab82f9c8b5190222384a41f4a26274), [`8afdabd`](https://github.com/ChainFuse/packages/commit/8afdabd8c30ace7c271df19032653cdc7886aae6), [`db6bf6f`](https://github.com/ChainFuse/packages/commit/db6bf6f92726d2ec03b72205df344dbbedf4a49b), [`61ac491`](https://github.com/ChainFuse/packages/commit/61ac4911bbbd12acd39926d313ffc5bf2d799fe8), [`954a7d1`](https://github.com/ChainFuse/packages/commit/954a7d1ebffef3f4e93c7c5dbf6431d0e04a6ef0), [`e55bdd3`](https://github.com/ChainFuse/packages/commit/e55bdd3f1aafb2efdc8a0adc21bf12799dff2d69)]:
    - @chainfuse/types@2.11.2

## 3.4.9

### Patch Changes

- [`6b8366a`](https://github.com/ChainFuse/packages/commit/6b8366abdfdf2396b98704f02df986f900c5d127) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Adapt to new zod schemas

- Updated dependencies [[`0566ad4`](https://github.com/ChainFuse/packages/commit/0566ad48b03cc75651ec69b3d2564efc8bd09c57)]:
    - @chainfuse/types@2.11.0

## 3.4.8

### Patch Changes

- [#561](https://github.com/ChainFuse/packages/pull/561) [`779e394`](https://github.com/ChainFuse/packages/commit/779e39487dbe08792aa18abcbdb2d342262df002) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/identity, openai

- [#558](https://github.com/ChainFuse/packages/pull/558) [`85ed2df`](https://github.com/ChainFuse/packages/commit/85ed2df55efc37d328b7b7600e92e5f11826f68d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(): bump form-data

- [`fb63235`](https://github.com/ChainFuse/packages/commit/fb63235d0184a181e80dd8c6d5ebbcef20ee33e8) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump typescript

- [#554](https://github.com/ChainFuse/packages/pull/554) [`320b78b`](https://github.com/ChainFuse/packages/commit/320b78bf1065b3416a968527c4914a896fb0d2c7) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#555](https://github.com/ChainFuse/packages/pull/555) [`082a760`](https://github.com/ChainFuse/packages/commit/082a760fa2c35d6e302dd6acf25ae8d24fbbeae8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`779e394`](https://github.com/ChainFuse/packages/commit/779e39487dbe08792aa18abcbdb2d342262df002), [`85ed2df`](https://github.com/ChainFuse/packages/commit/85ed2df55efc37d328b7b7600e92e5f11826f68d), [`fb63235`](https://github.com/ChainFuse/packages/commit/fb63235d0184a181e80dd8c6d5ebbcef20ee33e8), [`320b78b`](https://github.com/ChainFuse/packages/commit/320b78bf1065b3416a968527c4914a896fb0d2c7), [`082a760`](https://github.com/ChainFuse/packages/commit/082a760fa2c35d6e302dd6acf25ae8d24fbbeae8), [`1d8db06`](https://github.com/ChainFuse/packages/commit/1d8db06e5e6f05af79b6c9444144514feca330ae)]:
    - @chainfuse/types@2.10.29

## 3.4.7

### Patch Changes

- [#551](https://github.com/ChainFuse/packages/pull/551) [`33fa672`](https://github.com/ChainFuse/packages/commit/33fa6725003ca4a1db0d1b6a9416d0cc40b5665e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump chalk

- [#550](https://github.com/ChainFuse/packages/pull/550) [`b028816`](https://github.com/ChainFuse/packages/commit/b02881658e66e0b626125845aef543e04e25c8fc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#549](https://github.com/ChainFuse/packages/pull/549) [`d2f96b5`](https://github.com/ChainFuse/packages/commit/d2f96b5884217d52383706009121694ad01f1453) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#546](https://github.com/ChainFuse/packages/pull/546) [`c54be6d`](https://github.com/ChainFuse/packages/commit/c54be6deda8256634203effa3506941711f5224f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`33fa672`](https://github.com/ChainFuse/packages/commit/33fa6725003ca4a1db0d1b6a9416d0cc40b5665e), [`b028816`](https://github.com/ChainFuse/packages/commit/b02881658e66e0b626125845aef543e04e25c8fc), [`d2f96b5`](https://github.com/ChainFuse/packages/commit/d2f96b5884217d52383706009121694ad01f1453), [`c54be6d`](https://github.com/ChainFuse/packages/commit/c54be6deda8256634203effa3506941711f5224f)]:
    - @chainfuse/types@2.10.28

## 3.4.6

### Patch Changes

- [#530](https://github.com/ChainFuse/packages/pull/530) [`5e7ecde`](https://github.com/ChainFuse/packages/commit/5e7ecde7e0255c13e9ddfdbfcca827aa93051089) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump openai

- [#541](https://github.com/ChainFuse/packages/pull/541) [`44930d4`](https://github.com/ChainFuse/packages/commit/44930d4343c82573ce18efad681c5a85a965a977) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/arm-cognitiveservices, openai

- [#531](https://github.com/ChainFuse/packages/pull/531) [`c98376e`](https://github.com/ChainFuse/packages/commit/c98376ef6d406fb53c7c8ebd75ffb7c719dc5e78) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#543](https://github.com/ChainFuse/packages/pull/543) [`f57de4c`](https://github.com/ChainFuse/packages/commit/f57de4cc211251baa83c595661131efef3aeb6a1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump drizzle-orm

- [#545](https://github.com/ChainFuse/packages/pull/545) [`b25a8cd`](https://github.com/ChainFuse/packages/commit/b25a8cd29e1cfd07f4d6c4b5b7cca46dc2e4aa1c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(): bump form-data

- [#537](https://github.com/ChainFuse/packages/pull/537) [`b92bfda`](https://github.com/ChainFuse/packages/commit/b92bfdaae9c20102f29d1c3042de0fef194b8753) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#532](https://github.com/ChainFuse/packages/pull/532) [`519e852`](https://github.com/ChainFuse/packages/commit/519e8526537e50addffe9416faec02ad97b53354) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#542](https://github.com/ChainFuse/packages/pull/542) [`b01fedc`](https://github.com/ChainFuse/packages/commit/b01fedc1db96ae9d0fac310c00451e287068badc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#544](https://github.com/ChainFuse/packages/pull/544) [`817f084`](https://github.com/ChainFuse/packages/commit/817f084ef97e0591a18392853a94da320a60449d) Thanks [@demosjarco](https://github.com/demosjarco)! - Expand hash algorithm tests in cryptoHelpers.test.mts

- Updated dependencies [[`5e7ecde`](https://github.com/ChainFuse/packages/commit/5e7ecde7e0255c13e9ddfdbfcca827aa93051089), [`44930d4`](https://github.com/ChainFuse/packages/commit/44930d4343c82573ce18efad681c5a85a965a977), [`c98376e`](https://github.com/ChainFuse/packages/commit/c98376ef6d406fb53c7c8ebd75ffb7c719dc5e78), [`f57de4c`](https://github.com/ChainFuse/packages/commit/f57de4cc211251baa83c595661131efef3aeb6a1), [`b25a8cd`](https://github.com/ChainFuse/packages/commit/b25a8cd29e1cfd07f4d6c4b5b7cca46dc2e4aa1c), [`b92bfda`](https://github.com/ChainFuse/packages/commit/b92bfdaae9c20102f29d1c3042de0fef194b8753), [`519e852`](https://github.com/ChainFuse/packages/commit/519e8526537e50addffe9416faec02ad97b53354), [`b01fedc`](https://github.com/ChainFuse/packages/commit/b01fedc1db96ae9d0fac310c00451e287068badc)]:
    - @chainfuse/types@2.10.27

## 3.4.5

### Patch Changes

- [#525](https://github.com/ChainFuse/packages/pull/525) [`06ac0e6`](https://github.com/ChainFuse/packages/commit/06ac0e6977a9731f2207354a786baf9bcfabbee5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/openai-compatible, ai, openai

- [#527](https://github.com/ChainFuse/packages/pull/527) [`ce2e0e3`](https://github.com/ChainFuse/packages/commit/ce2e0e39748c0489648c994fc791bcf87ce8b38d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#528](https://github.com/ChainFuse/packages/pull/528) [`394d4b7`](https://github.com/ChainFuse/packages/commit/394d4b7f048efb92903cb381c709d760bd4da8ce) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump drizzle-orm

- [#523](https://github.com/ChainFuse/packages/pull/523) [`054cc6c`](https://github.com/ChainFuse/packages/commit/054cc6caff59f4c2952383174fd9fcdab30e2268) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#524](https://github.com/ChainFuse/packages/pull/524) [`88bd33b`](https://github.com/ChainFuse/packages/commit/88bd33b826a4802ce5d82547c5a0123ecb77954a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump zod

- [`3fe2c82`](https://github.com/ChainFuse/packages/commit/3fe2c82d893c480fa55bda846ca967f34f51c881) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Manually specify zod version to use

- Updated dependencies [[`06ac0e6`](https://github.com/ChainFuse/packages/commit/06ac0e6977a9731f2207354a786baf9bcfabbee5), [`ce2e0e3`](https://github.com/ChainFuse/packages/commit/ce2e0e39748c0489648c994fc791bcf87ce8b38d), [`394d4b7`](https://github.com/ChainFuse/packages/commit/394d4b7f048efb92903cb381c709d760bd4da8ce), [`054cc6c`](https://github.com/ChainFuse/packages/commit/054cc6caff59f4c2952383174fd9fcdab30e2268), [`88bd33b`](https://github.com/ChainFuse/packages/commit/88bd33b826a4802ce5d82547c5a0123ecb77954a)]:
    - @chainfuse/types@2.10.26

## 3.4.4

### Patch Changes

- [#521](https://github.com/ChainFuse/packages/pull/521) [`a0dd0df`](https://github.com/ChainFuse/packages/commit/a0dd0df7c8ddabc3c58f9f3cb8e67c9a4121a193) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/identity, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [#506](https://github.com/ChainFuse/packages/pull/506) [`8b621e0`](https://github.com/ChainFuse/packages/commit/8b621e0ef4f4cea7fdda0faffe430f11c6077626) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#514](https://github.com/ChainFuse/packages/pull/514) [`3080e82`](https://github.com/ChainFuse/packages/commit/3080e826b1e7b4ddff32a75e611d3fcacd692f8e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, prettier, typescript-eslint

- [#511](https://github.com/ChainFuse/packages/pull/511) [`d021b7a`](https://github.com/ChainFuse/packages/commit/d021b7af25bd2db2e8ca91e1e68b9eb769060e6f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @discordjs/rest

- [`dd9684f`](https://github.com/ChainFuse/packages/commit/dd9684fa23af1f37059c75cf16d1dfbf6c8b0faf) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump haversine-distance

- [`aa0e94d`](https://github.com/ChainFuse/packages/commit/aa0e94d9745ac247852f05d27f49aa6027852da9) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @changesets/cli, lerna

- [#507](https://github.com/ChainFuse/packages/pull/507) [`00a5667`](https://github.com/ChainFuse/packages/commit/00a5667f23aae78d420a70eec4be9fabc0cc4188) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#508](https://github.com/ChainFuse/packages/pull/508) [`a46798c`](https://github.com/ChainFuse/packages/commit/a46798c5f1cdcdb4e829c84b0ff0f03c7f756822) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types, @types/validator

- [#522](https://github.com/ChainFuse/packages/pull/522) [`afca1a5`](https://github.com/ChainFuse/packages/commit/afca1a50a881814a6653b96a0267e6c76a9c0198) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#510](https://github.com/ChainFuse/packages/pull/510) [`cfd4fcc`](https://github.com/ChainFuse/packages/commit/cfd4fcc268da9c98348e5d1306909f3332767f15) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- [#520](https://github.com/ChainFuse/packages/pull/520) [`74256b9`](https://github.com/ChainFuse/packages/commit/74256b9033c7f4e7a90ed7b5a2d9de1de5c87337) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`a0dd0df`](https://github.com/ChainFuse/packages/commit/a0dd0df7c8ddabc3c58f9f3cb8e67c9a4121a193), [`8b621e0`](https://github.com/ChainFuse/packages/commit/8b621e0ef4f4cea7fdda0faffe430f11c6077626), [`3080e82`](https://github.com/ChainFuse/packages/commit/3080e826b1e7b4ddff32a75e611d3fcacd692f8e), [`d021b7a`](https://github.com/ChainFuse/packages/commit/d021b7af25bd2db2e8ca91e1e68b9eb769060e6f), [`dd9684f`](https://github.com/ChainFuse/packages/commit/dd9684fa23af1f37059c75cf16d1dfbf6c8b0faf), [`aa0e94d`](https://github.com/ChainFuse/packages/commit/aa0e94d9745ac247852f05d27f49aa6027852da9), [`00a5667`](https://github.com/ChainFuse/packages/commit/00a5667f23aae78d420a70eec4be9fabc0cc4188), [`a46798c`](https://github.com/ChainFuse/packages/commit/a46798c5f1cdcdb4e829c84b0ff0f03c7f756822), [`afca1a5`](https://github.com/ChainFuse/packages/commit/afca1a50a881814a6653b96a0267e6c76a9c0198), [`cfd4fcc`](https://github.com/ChainFuse/packages/commit/cfd4fcc268da9c98348e5d1306909f3332767f15), [`74256b9`](https://github.com/ChainFuse/packages/commit/74256b9033c7f4e7a90ed7b5a2d9de1de5c87337)]:
    - @chainfuse/types@2.10.25

## 3.4.3

### Patch Changes

- [#502](https://github.com/ChainFuse/packages/pull/502) [`622a443`](https://github.com/ChainFuse/packages/commit/622a4438798fd8de48a20991d7bcba7abe693b25) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- [`34adf50`](https://github.com/ChainFuse/packages/commit/34adf502bdb14480bdfd036ef5791ff320a3ad99) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Properly respect no color

- Updated dependencies [[`622a443`](https://github.com/ChainFuse/packages/commit/622a4438798fd8de48a20991d7bcba7abe693b25)]:
    - @chainfuse/types@2.10.24

## 3.4.2

### Patch Changes

- [#497](https://github.com/ChainFuse/packages/pull/497) [`efab64d`](https://github.com/ChainFuse/packages/commit/efab64db141a4704c5079786e22263e3a0705e70) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump workers-ai-provider

- [#498](https://github.com/ChainFuse/packages/pull/498) [`2be158e`](https://github.com/ChainFuse/packages/commit/2be158e1e3aff429d0bbe265f13b659abb1b8998) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump tsx

- [#499](https://github.com/ChainFuse/packages/pull/499) [`68384be`](https://github.com/ChainFuse/packages/commit/68384becfa05dbb3a2b6c0a779361e11e06a7592) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- [`33176c5`](https://github.com/ChainFuse/packages/commit/33176c57fb4a1362929f47c1680c7ced272e2bf8) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix cache dates

- Updated dependencies [[`efab64d`](https://github.com/ChainFuse/packages/commit/efab64db141a4704c5079786e22263e3a0705e70), [`2be158e`](https://github.com/ChainFuse/packages/commit/2be158e1e3aff429d0bbe265f13b659abb1b8998), [`68384be`](https://github.com/ChainFuse/packages/commit/68384becfa05dbb3a2b6c0a779361e11e06a7592)]:
    - @chainfuse/types@2.10.23

## 3.4.1

### Patch Changes

- [`91af7cb`](https://github.com/ChainFuse/packages/commit/91af7cbb4b14a6b3ab5ac3782822f6f048ba1929) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Make `cachePurge` `false` by default

## 3.4.0

### Minor Changes

- [`2ffe943`](https://github.com/ChainFuse/packages/commit/2ffe943fc69fa8a6893b60b95f49fcd626433ac7) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add cache purging to db cache

### Patch Changes

- [#491](https://github.com/ChainFuse/packages/pull/491) [`c7bf69d`](https://github.com/ChainFuse/packages/commit/c7bf69d3d57e26dc2fc20e9a45ffb36483154922) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump openai

- [#493](https://github.com/ChainFuse/packages/pull/493) [`cbbf5c5`](https://github.com/ChainFuse/packages/commit/cbbf5c5d2f9466abaedfe7679a5ab28411ca2321) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#492](https://github.com/ChainFuse/packages/pull/492) [`32e908b`](https://github.com/ChainFuse/packages/commit/32e908b59aa82c32be8d6918faa453d43c1af1d9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#494](https://github.com/ChainFuse/packages/pull/494) [`1a292a9`](https://github.com/ChainFuse/packages/commit/1a292a9219101e8144ef2a638be7940dff223cf9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`c7bf69d`](https://github.com/ChainFuse/packages/commit/c7bf69d3d57e26dc2fc20e9a45ffb36483154922), [`cbbf5c5`](https://github.com/ChainFuse/packages/commit/cbbf5c5d2f9466abaedfe7679a5ab28411ca2321), [`32e908b`](https://github.com/ChainFuse/packages/commit/32e908b59aa82c32be8d6918faa453d43c1af1d9), [`1a292a9`](https://github.com/ChainFuse/packages/commit/1a292a9219101e8144ef2a638be7940dff223cf9)]:
    - @chainfuse/types@2.10.22

## 3.3.2

### Patch Changes

- [`52396d1`](https://github.com/ChainFuse/packages/commit/52396d1b451a750d595a8c99a4b35e6202ecf872) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix constructor arguments type

- [`be5d8f7`](https://github.com/ChainFuse/packages/commit/be5d8f79a85268cbe067d6ba4aaea883ab9b44d3) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix dynamic imports

## 3.3.1

### Patch Changes

- [#488](https://github.com/ChainFuse/packages/pull/488) [`a848c0e`](https://github.com/ChainFuse/packages/commit/a848c0e794aaa1e8f954cf3d966aaeaed4724243) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump drizzle-orm

- [#486](https://github.com/ChainFuse/packages/pull/486) [`9447335`](https://github.com/ChainFuse/packages/commit/94473350a7fc985d821da2f21bf59e450eec6717) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#487](https://github.com/ChainFuse/packages/pull/487) [`1f7c2c9`](https://github.com/ChainFuse/packages/commit/1f7c2c93bb7a4ee33ba9ea075465d2b2e382d126) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`83afbcf`](https://github.com/ChainFuse/packages/commit/83afbcfafb5a7226185d0a66bdea75dfddc5c8c5), [`a848c0e`](https://github.com/ChainFuse/packages/commit/a848c0e794aaa1e8f954cf3d966aaeaed4724243), [`9447335`](https://github.com/ChainFuse/packages/commit/94473350a7fc985d821da2f21bf59e450eec6717), [`1f7c2c9`](https://github.com/ChainFuse/packages/commit/1f7c2c93bb7a4ee33ba9ea075465d2b2e382d126), [`ecd1ec0`](https://github.com/ChainFuse/packages/commit/ecd1ec0bcead62aeb4c23e073badda532126e7a1)]:
    - @chainfuse/types@2.10.21

## 3.3.0

### Minor Changes

- [`804d3d2`](https://github.com/ChainFuse/packages/commit/804d3d21aa32b08246051bc7efbf986b1c1659c9) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add db helpers

- [`19becc3`](https://github.com/ChainFuse/packages/commit/19becc3aaba7c8b4539b609771adc8a1d58e5357) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add sleep promise

- [`dba2b1a`](https://github.com/ChainFuse/packages/commit/dba2b1aa4284a4e978d2694bdcc69eeac68fa420) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add function retry helper

## 3.2.12

### Patch Changes

- [#479](https://github.com/ChainFuse/packages/pull/479) [`eef0e80`](https://github.com/ChainFuse/packages/commit/eef0e800d029da0152159d261eac005f3fb3e656) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/google, openai

- [#482](https://github.com/ChainFuse/packages/pull/482) [`15df591`](https://github.com/ChainFuse/packages/commit/15df591c018b73b3f5ecd5a055baa5b55c75f72f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#480](https://github.com/ChainFuse/packages/pull/480) [`90f1a08`](https://github.com/ChainFuse/packages/commit/90f1a0869df64a66df1ce6cd10803e1d1a78196f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#483](https://github.com/ChainFuse/packages/pull/483) [`9686abc`](https://github.com/ChainFuse/packages/commit/9686abc61af7057e48e873eedd1d4e92c16eb44f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- Updated dependencies [[`eef0e80`](https://github.com/ChainFuse/packages/commit/eef0e800d029da0152159d261eac005f3fb3e656), [`15df591`](https://github.com/ChainFuse/packages/commit/15df591c018b73b3f5ecd5a055baa5b55c75f72f), [`90f1a08`](https://github.com/ChainFuse/packages/commit/90f1a0869df64a66df1ce6cd10803e1d1a78196f), [`9686abc`](https://github.com/ChainFuse/packages/commit/9686abc61af7057e48e873eedd1d4e92c16eb44f), [`851d225`](https://github.com/ChainFuse/packages/commit/851d225ec170c4e1eb1c6161f7cc08266f633569)]:
    - @chainfuse/types@2.10.20

## 3.2.11

### Patch Changes

- [`dd4955b`](https://github.com/ChainFuse/packages/commit/dd4955bc65650f0f2f744f3be442a957c62173b3) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add tree shake imports

- [`9c7c00e`](https://github.com/ChainFuse/packages/commit/9c7c00e1a5bd854a1984306056ceb50445ce4e72) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Simplify `QwikCityPlatform`

## 3.2.10

### Patch Changes

- [`a1d883f`](https://github.com/ChainFuse/packages/commit/a1d883f5cded42038871dedfadd41d203cd3d2b9) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Make `UuidExport` type more accurate

- Updated dependencies [[`2857e66`](https://github.com/ChainFuse/packages/commit/2857e66ae64ef203652f3285c387fb1baffcf71c)]:
    - @chainfuse/types@2.10.18

## 3.2.9

### Patch Changes

- [#470](https://github.com/ChainFuse/packages/pull/470) [`8edb175`](https://github.com/ChainFuse/packages/commit/8edb1751b5f276adf85b9ae16fbf4822b954990c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types, wrangler

- [#468](https://github.com/ChainFuse/packages/pull/468) [`2ff7159`](https://github.com/ChainFuse/packages/commit/2ff71593e2a22644ee7f9f53dbb6e41404ff860e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- [`35f30f6`](https://github.com/ChainFuse/packages/commit/35f30f6f2bdbcb504d151d7cabdf903e49af55f1) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Migrate checks to zod for better stability

- Updated dependencies [[`8edb175`](https://github.com/ChainFuse/packages/commit/8edb1751b5f276adf85b9ae16fbf4822b954990c), [`2ff7159`](https://github.com/ChainFuse/packages/commit/2ff71593e2a22644ee7f9f53dbb6e41404ff860e), [`9805f68`](https://github.com/ChainFuse/packages/commit/9805f68e4d7cf3d3593d8824b6a7f942dcb5f626), [`baea3ad`](https://github.com/ChainFuse/packages/commit/baea3ad452c4d03078c4953fef0965303616b934)]:
    - @chainfuse/types@2.10.17

## 3.2.8

### Patch Changes

- [#458](https://github.com/ChainFuse/packages/pull/458) [`a667696`](https://github.com/ChainFuse/packages/commit/a6676966b4c903884c4f466259d3bb4095631a60) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, workers-ai-provider, openai

- [#461](https://github.com/ChainFuse/packages/pull/461) [`f921a03`](https://github.com/ChainFuse/packages/commit/f921a03a9cceb755965ca07a38c45ee2b74a0397) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#465](https://github.com/ChainFuse/packages/pull/465) [`f3331ae`](https://github.com/ChainFuse/packages/commit/f3331ae259786ce4402558af1a13e463d548a555) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#466](https://github.com/ChainFuse/packages/pull/466) [`f655aec`](https://github.com/ChainFuse/packages/commit/f655aec7a13328c4db1034bfe1541a57a959df53) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, wrangler

- [#463](https://github.com/ChainFuse/packages/pull/463) [`9c6b8ec`](https://github.com/ChainFuse/packages/commit/9c6b8ec5e22025d88b335e26ee11350a5b39d360) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump validator

- [#462](https://github.com/ChainFuse/packages/pull/462) [`2ed80f8`](https://github.com/ChainFuse/packages/commit/2ed80f8bb07249d3d55022ee691e0cad1ab2957d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

## 3.2.7

### Patch Changes

- [#450](https://github.com/ChainFuse/packages/pull/450) [`5de0aac`](https://github.com/ChainFuse/packages/commit/5de0aace58b482393183a1695295a7758fa90eb9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump microsoft/DevSkim-Action

- [#446](https://github.com/ChainFuse/packages/pull/446) [`4eea5ec`](https://github.com/ChainFuse/packages/commit/4eea5ec42f868f478d5c25c9b34cf6d655934d70) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump workers-ai-provider, openai

- [#451](https://github.com/ChainFuse/packages/pull/451) [`0bcbc99`](https://github.com/ChainFuse/packages/commit/0bcbc99e0c86bf3492064381caa728e598bbe6c7) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#453](https://github.com/ChainFuse/packages/pull/453) [`6ff5f3a`](https://github.com/ChainFuse/packages/commit/6ff5f3a323d911b7af083c63da989761f1d38d25) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types, @builder.io/qwik-city, @types/validator

- [#448](https://github.com/ChainFuse/packages/pull/448) [`66a3aa5`](https://github.com/ChainFuse/packages/commit/66a3aa5ed889183ec2157a41964e265f0bd373bd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

## 3.2.6

### Patch Changes

- [`ff89407`](https://github.com/ChainFuse/packages/commit/ff8940775dfc06d91ed4cbb9b7236b69748bb643) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Force import from v3

## 3.2.5

### Patch Changes

- [#439](https://github.com/ChainFuse/packages/pull/439) [`e0cb008`](https://github.com/ChainFuse/packages/commit/e0cb008b6221923c68ed7ba956093de9a19d5c18) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump changesets/action

- [#438](https://github.com/ChainFuse/packages/pull/438) [`1586a98`](https://github.com/ChainFuse/packages/commit/1586a98db03d5c5b98842ae87f16ea012e14d811) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#437](https://github.com/ChainFuse/packages/pull/437) [`9ec6b62`](https://github.com/ChainFuse/packages/commit/9ec6b6229aef7a0b10ee04bc097189aac5340c23) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump ai, workers-ai-provider, openai

- [#440](https://github.com/ChainFuse/packages/pull/440) [`0932744`](https://github.com/ChainFuse/packages/commit/0932744c8eb442c1a5bd4af9ae3ad96c0240f352) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump wrangler

- [#442](https://github.com/ChainFuse/packages/pull/442) [`849697b`](https://github.com/ChainFuse/packages/commit/849697be6bfa232f7dc77ac85d69cb1070fe0e88) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint

- [#441](https://github.com/ChainFuse/packages/pull/441) [`f16aec8`](https://github.com/ChainFuse/packages/commit/f16aec81e34c0348b775736a27d53bb17b57b95d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#443](https://github.com/ChainFuse/packages/pull/443) [`738c38d`](https://github.com/ChainFuse/packages/commit/738c38dbbf26bc04cd84686486e19ceba8409198) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump zod

## 3.2.4

### Patch Changes

- [#430](https://github.com/ChainFuse/packages/pull/430) [`07a43ab`](https://github.com/ChainFuse/packages/commit/07a43abfef4a9de33add5bb740379d914050dff5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/dependency-review-action

- [#434](https://github.com/ChainFuse/packages/pull/434) [`2c16814`](https://github.com/ChainFuse/packages/commit/2c1681466c4872102eb04b54ddd1d01b8fc5c4b1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/identity, workers-ai-provider

- [#433](https://github.com/ChainFuse/packages/pull/433) [`5354679`](https://github.com/ChainFuse/packages/commit/53546793d55db39a568283f762199cf89c8e2f73) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump wrangler

- [#432](https://github.com/ChainFuse/packages/pull/432) [`4ff1e4f`](https://github.com/ChainFuse/packages/commit/4ff1e4fbbcd4d3453c8b5521d089e12cbbcd4d3d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 3.2.3

### Patch Changes

- [#422](https://github.com/ChainFuse/packages/pull/422) [`a1d32c5`](https://github.com/ChainFuse/packages/commit/a1d32c5d519610944b14a872b6e322d5e145a6ae) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump changesets/action

- [#421](https://github.com/ChainFuse/packages/pull/421) [`7865449`](https://github.com/ChainFuse/packages/commit/786544913fdbd7661d6203a7ae9c33693dd0f64a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump dependabot/fetch-metadata

- [#420](https://github.com/ChainFuse/packages/pull/420) [`da9278d`](https://github.com/ChainFuse/packages/commit/da9278d878dea24a7b456d4524f4976d568f6acc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/dependency-review-action

- [#419](https://github.com/ChainFuse/packages/pull/419) [`c67ea5f`](https://github.com/ChainFuse/packages/commit/c67ea5ffbc60d31ff07f1f7641a70904e1b7672d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/google, workers-ai-provider, openai

- [#424](https://github.com/ChainFuse/packages/pull/424) [`0a46b22`](https://github.com/ChainFuse/packages/commit/0a46b22d33b758099c6e52bc9bc94a1bed19d81c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript-eslint

- [#425](https://github.com/ChainFuse/packages/pull/425) [`8528796`](https://github.com/ChainFuse/packages/commit/8528796d85c3633c2aed914ffb0100ae2df57950) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#423](https://github.com/ChainFuse/packages/pull/423) [`2857e89`](https://github.com/ChainFuse/packages/commit/2857e89eb48a4d1e1fd3aaa6a3a31fbedbc36ee1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`e3af43b`](https://github.com/ChainFuse/packages/commit/e3af43b74325926c49ce5822be2dd46505fb5b58) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Support checking local for pages

## 3.2.2

### Patch Changes

- [#416](https://github.com/ChainFuse/packages/pull/416) [`dbbc10c`](https://github.com/ChainFuse/packages/commit/dbbc10ced43cccf4ca685367688bfe86595c0505) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#417](https://github.com/ChainFuse/packages/pull/417) [`76ce800`](https://github.com/ChainFuse/packages/commit/76ce800dfc30f066890e48fc353523317d81609f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

## 3.2.1

### Patch Changes

- [#407](https://github.com/ChainFuse/packages/pull/407) [`d13b011`](https://github.com/ChainFuse/packages/commit/d13b011d6d952d8a51cdf61e0fe415974c3dc683) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump changesets/action

- [#406](https://github.com/ChainFuse/packages/pull/406) [`5c8084d`](https://github.com/ChainFuse/packages/commit/5c8084d1a70d25bf4499f7d3c4d15cb8f00ccbbd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#413](https://github.com/ChainFuse/packages/pull/413) [`4bbd7b2`](https://github.com/ChainFuse/packages/commit/4bbd7b2a60ec8a99dd66878c560d9fbee0681fce) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/google, ai, openai

- [#412](https://github.com/ChainFuse/packages/pull/412) [`17f90d5`](https://github.com/ChainFuse/packages/commit/17f90d56f9aed30e92383b96d15a78390c743569) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#409](https://github.com/ChainFuse/packages/pull/409) [`c3dabfa`](https://github.com/ChainFuse/packages/commit/c3dabfa5d48165e115e1b008492f2f7f35bed8dc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#411](https://github.com/ChainFuse/packages/pull/411) [`229c2b2`](https://github.com/ChainFuse/packages/commit/229c2b2f9b153aa03ddaeb2a0ed2975400e526f6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#410](https://github.com/ChainFuse/packages/pull/410) [`e57dfff`](https://github.com/ChainFuse/packages/commit/e57dfffd817b6637e0c69ec32f241125d88b6355) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

## 3.2.0

### Minor Changes

- [`3de9564`](https://github.com/ChainFuse/packages/commit/3de9564be67be5695e99275bc4201ca127975a21) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Better sensitive header handling

### Patch Changes

- [#398](https://github.com/ChainFuse/packages/pull/398) [`a8d7239`](https://github.com/ChainFuse/packages/commit/a8d723957eb7a8de806ef8b471d55e005f2b4475) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/download-artifact

- [#399](https://github.com/ChainFuse/packages/pull/399) [`e95ebf7`](https://github.com/ChainFuse/packages/commit/e95ebf7554b69da166f673a2046423ca9c0538c8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai, openai

- [#402](https://github.com/ChainFuse/packages/pull/402) [`b3724e9`](https://github.com/ChainFuse/packages/commit/b3724e95dd20f259373200386311c792525c60f0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript-eslint

- [#403](https://github.com/ChainFuse/packages/pull/403) [`3c8a598`](https://github.com/ChainFuse/packages/commit/3c8a59864d7ccaf39337f3eaa52d4267b3dc53f6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @discordjs/rest

- [#400](https://github.com/ChainFuse/packages/pull/400) [`0b08647`](https://github.com/ChainFuse/packages/commit/0b08647d7210ebfcf533a39ce60be9d66080ce1e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

- [#401](https://github.com/ChainFuse/packages/pull/401) [`8b187cf`](https://github.com/ChainFuse/packages/commit/8b187cf1bea68997ccd3281acc2b83264d7c2283) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 3.1.0

### Minor Changes

- [`51a0a96`](https://github.com/ChainFuse/packages/commit/51a0a962e0d52ef6a02b7238ee42996bbbd157e9) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add error logging

### Patch Changes

- [#387](https://github.com/ChainFuse/packages/pull/387) [`34d1123`](https://github.com/ChainFuse/packages/commit/34d1123a877b81e0b38b2af18f80ce1facd9e9bc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump step-security/harden-runner

- [#394](https://github.com/ChainFuse/packages/pull/394) [`ee7a3e1`](https://github.com/ChainFuse/packages/commit/ee7a3e135c8a34d3e33b590ed62119f156353741) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#395](https://github.com/ChainFuse/packages/pull/395) [`2ca24a1`](https://github.com/ChainFuse/packages/commit/2ca24a1c2583468353bdc5e4f7f17e33b9849b31) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, openai

- [#396](https://github.com/ChainFuse/packages/pull/396) [`dd3d7ec`](https://github.com/ChainFuse/packages/commit/dd3d7ec2698f0f031b4c111ad3626c4d7229ef85) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

## 3.0.2

### Patch Changes

- [`7e58ff4`](https://github.com/ChainFuse/packages/commit/7e58ff411721d0f34891f1388374e197a75ba569) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Use new tree shake import

## 3.0.1

### Patch Changes

- [#388](https://github.com/ChainFuse/packages/pull/388) [`290c96a`](https://github.com/ChainFuse/packages/commit/290c96ad4dd744c6963792017804438a10b9e6a5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @azure/identity, @ai-sdk/google, @ai-sdk/openai-compatible, openai

- [#390](https://github.com/ChainFuse/packages/pull/390) [`5f485fd`](https://github.com/ChainFuse/packages/commit/5f485fd8bafcca95d2dbe8d815d82450df392868) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#389](https://github.com/ChainFuse/packages/pull/389) [`b742fc1`](https://github.com/ChainFuse/packages/commit/b742fc124bed95d6affe02b6ba781403bdcb2cb3) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

## 3.0.0

### Major Changes

- [`98978cd`](https://github.com/ChainFuse/packages/commit/98978cd55e2e6e99a726492bbe4a7ab61a1c28ac) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add way better logging options for cf api

- [`b336f15`](https://github.com/ChainFuse/packages/commit/b336f155239c1c8f14f2faa1b2d173c180378021) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add way better logging options for fetch

- [`bb8a735`](https://github.com/ChainFuse/packages/commit/bb8a7351934e5c33f3dae98a1289cc5b3f3d4178) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add way better logging options for discord rest

### Patch Changes

- [#377](https://github.com/ChainFuse/packages/pull/377) [`be0689d`](https://github.com/ChainFuse/packages/commit/be0689d4f19981f854a6dee79ecd372f848b15df) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/setup-node

- [#383](https://github.com/ChainFuse/packages/pull/383) [`33b06b4`](https://github.com/ChainFuse/packages/commit/33b06b4ad2ba47331b225e8f7bb869abd9ec3bae) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @azure/identity, @ai-sdk/azure, @ai-sdk/openai, ai, openai

- [#378](https://github.com/ChainFuse/packages/pull/378) [`e8393bc`](https://github.com/ChainFuse/packages/commit/e8393bc6cc627c4dbdf5b65e4969cdaadb91da8b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#380](https://github.com/ChainFuse/packages/pull/380) [`2ce79bd`](https://github.com/ChainFuse/packages/commit/2ce79bd25d2f5719a37b0229734dedf75331d61e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#381](https://github.com/ChainFuse/packages/pull/381) [`5977e04`](https://github.com/ChainFuse/packages/commit/5977e04e498874daaed90d487c44740755141776) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @changesets/cli

- [#385](https://github.com/ChainFuse/packages/pull/385) [`0764077`](https://github.com/ChainFuse/packages/commit/0764077f8f85070d9db2bc9ad6814e50d821bbfd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#384](https://github.com/ChainFuse/packages/pull/384) [`ee55c0d`](https://github.com/ChainFuse/packages/commit/ee55c0d44fd8c511c6eb36ebed0ad7fd7e86961b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#379](https://github.com/ChainFuse/packages/pull/379) [`f442afc`](https://github.com/ChainFuse/packages/commit/f442afc57c9b3dd9f88b2547fde5943d37efee36) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types, @types/validator

- [#386](https://github.com/ChainFuse/packages/pull/386) [`e7aff8c`](https://github.com/ChainFuse/packages/commit/e7aff8c83f00d97cf3ee333f0676c2e80fdcef02) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump zod

- [`e7b9797`](https://github.com/ChainFuse/packages/commit/e7b9797400938b36d046baefd284c439198e36b3) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Discord rest - check if `caches` is available

## 2.4.2

### Patch Changes

- [`0596581`](https://github.com/ChainFuse/packages/commit/059658109552b0fcf84324242a984069b7b2038c) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): macos terminal only supports 2

## 2.4.1

### Patch Changes

- [`c455d46`](https://github.com/ChainFuse/packages/commit/c455d46bdb0c102e0404294ed3f699e40ae10cea) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add method colors matching to swagger

- [`bf61557`](https://github.com/ChainFuse/packages/commit/bf61557ecfa68271bbc1febcd2ab02d69b26d328) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Upgrade logs to trucolor

## 2.4.0

### Minor Changes

- [`995d30b`](https://github.com/ChainFuse/packages/commit/995d30bea8940f30a37feb8bc9fa76a59a23de1b) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Allow async loggers

### Patch Changes

- [`1dd19e2`](https://github.com/ChainFuse/packages/commit/1dd19e21dcd2848aa68a40972b3d805a38608058) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add in colors for net helpers logging

## 2.3.3

### Patch Changes

- [#369](https://github.com/ChainFuse/packages/pull/369) [`f9c5af0`](https://github.com/ChainFuse/packages/commit/f9c5af0afd6579a9db0739cd3e620d992c4753a0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#371](https://github.com/ChainFuse/packages/pull/371) [`5074bcc`](https://github.com/ChainFuse/packages/commit/5074bcca98dd864da0ac53cc9179b97acd92f808) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#370](https://github.com/ChainFuse/packages/pull/370) [`fa916e1`](https://github.com/ChainFuse/packages/commit/fa916e1e79b727a9f2a4b66849bd83341dffb8a1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [`2dc0788`](https://github.com/ChainFuse/packages/commit/2dc0788f9865ec644be881f868baecbcd47697e6) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Allow calling `isRequestLike()` externally

## 2.3.2

### Patch Changes

- [#364](https://github.com/ChainFuse/packages/pull/364) [`b4e8d7f`](https://github.com/ChainFuse/packages/commit/b4e8d7f2202e3ff3c4bac0675d834c7fd847ce65) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

## 2.3.1

### Patch Changes

- [`00795bb`](https://github.com/ChainFuse/packages/commit/00795bb1ed6b863215b44ab7c89e61de70db123e) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix body logging

- [`ce567ed`](https://github.com/ChainFuse/packages/commit/ce567ed938c898fd6bc1d4125687748319c902a0) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Pass in body through

## 2.3.0

### Minor Changes

- [`ae656f7`](https://github.com/ChainFuse/packages/commit/ae656f73f41558164f812971b67ec97f70cdbdb0) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Use new logger

### Patch Changes

- [#356](https://github.com/ChainFuse/packages/pull/356) [`1b5eab1`](https://github.com/ChainFuse/packages/commit/1b5eab1066601d86fdc827746d9369dd5f16b440) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#357](https://github.com/ChainFuse/packages/pull/357) [`9c0da3b`](https://github.com/ChainFuse/packages/commit/9c0da3b66bdc1a796553720a3b7f8c30b5b00452) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#360](https://github.com/ChainFuse/packages/pull/360) [`448590d`](https://github.com/ChainFuse/packages/commit/448590d6b80f2d82d12948084216f90e3441027d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#358](https://github.com/ChainFuse/packages/pull/358) [`2df8e4e`](https://github.com/ChainFuse/packages/commit/2df8e4e71f10e7296a067168ff09f8a374244bb4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript

- [#359](https://github.com/ChainFuse/packages/pull/359) [`798ab32`](https://github.com/ChainFuse/packages/commit/798ab32283c1818568d523b6807ece6cee939d6f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

## 2.2.4

### Patch Changes

- [#351](https://github.com/ChainFuse/packages/pull/351) [`b92b0b0`](https://github.com/ChainFuse/packages/commit/b92b0b0c586db365572b595ffa0872dce96fecf5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump step-security/harden-runner, actions/dependency-review-action

- [#349](https://github.com/ChainFuse/packages/pull/349) [`4425727`](https://github.com/ChainFuse/packages/commit/442572739807f9d2dff5d0ab396dfcc2a11e9fd7) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/openai-compatible, workers-ai-provider, openai

- [#350](https://github.com/ChainFuse/packages/pull/350) [`3f7073b`](https://github.com/ChainFuse/packages/commit/3f7073b41ec95bde72ff8f571920a5a54f641768) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`2da74cf`](https://github.com/ChainFuse/packages/commit/2da74cf7ca4da4acc9a3ec0904a3d2c2124ebebe) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node

## 2.2.3

### Patch Changes

- [#347](https://github.com/ChainFuse/packages/pull/347) [`1d6dd52`](https://github.com/ChainFuse/packages/commit/1d6dd529df6d4eba05816262dc80b14019700593) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#346](https://github.com/ChainFuse/packages/pull/346) [`fdf8039`](https://github.com/ChainFuse/packages/commit/fdf80391057606db9c6cbf8b4127e8d6760c4379) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 2.2.2

### Patch Changes

- [`0188d1e`](https://github.com/ChainFuse/packages/commit/0188d1e9152d70260adcda9ef22cf2934ff73cbd) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

## 2.2.1

### Patch Changes

- [#335](https://github.com/ChainFuse/packages/pull/335) [`a70965f`](https://github.com/ChainFuse/packages/commit/a70965f316d0321dddfe6737519d058e2b0ca123) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#334](https://github.com/ChainFuse/packages/pull/334) [`b2e26d9`](https://github.com/ChainFuse/packages/commit/b2e26d9a67c7551d8835c25d77a8a2ef1633896e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 2.2.0

### Minor Changes

- [`6f89634`](https://github.com/ChainFuse/packages/commit/6f896348bc5aba5e83045552da1fc92251b47c81) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(deprecate): `D1Blob` isn't used anymore

## 2.1.1

### Patch Changes

- [#327](https://github.com/ChainFuse/packages/pull/327) [`eebc217`](https://github.com/ChainFuse/packages/commit/eebc2177aef539edb4b0f3a3748c211b58c435c0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#329](https://github.com/ChainFuse/packages/pull/329) [`35cb8c8`](https://github.com/ChainFuse/packages/commit/35cb8c8363ced2bf15f44cb4aced9ef560479df9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint

- [#328](https://github.com/ChainFuse/packages/pull/328) [`09ca2c4`](https://github.com/ChainFuse/packages/commit/09ca2c43646c36e1e4e3fa00ee7ee9d576a75e4e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 2.1.0

### Minor Changes

- [`e352c57`](https://github.com/ChainFuse/packages/commit/e352c579680d2a8d5fc8e33d0d51d3df0f65b4ae) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add `bigint` conversions

## 2.0.3

### Patch Changes

- [#314](https://github.com/ChainFuse/packages/pull/314) [`9e661a0`](https://github.com/ChainFuse/packages/commit/9e661a09be688afd61d35242c440f9e9f272628a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/setup-node

- [#320](https://github.com/ChainFuse/packages/pull/320) [`fc4d74b`](https://github.com/ChainFuse/packages/commit/fc4d74b878a77f7918cff7c48af12b5af4bc52d8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/upload-artifact

- [#312](https://github.com/ChainFuse/packages/pull/312) [`c490815`](https://github.com/ChainFuse/packages/commit/c49081531cae4ce6ff05209337bcb24f93497153) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/download-artifact

- [#321](https://github.com/ChainFuse/packages/pull/321) [`9d4c1c9`](https://github.com/ChainFuse/packages/commit/9d4c1c9cadea1304f9378afb580af2548445e26e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/cache

- [#313](https://github.com/ChainFuse/packages/pull/313) [`7ace41a`](https://github.com/ChainFuse/packages/commit/7ace41ab87fa63087fcf27990ce47c6e07db917b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#322](https://github.com/ChainFuse/packages/pull/322) [`4a32430`](https://github.com/ChainFuse/packages/commit/4a32430e4911568bbb2f8e3a01b9a527dfe31e80) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#315](https://github.com/ChainFuse/packages/pull/315) [`7086c46`](https://github.com/ChainFuse/packages/commit/7086c465208e23c9ebbea9c2d39357a267aa7ce3) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [#316](https://github.com/ChainFuse/packages/pull/316) [`be620a6`](https://github.com/ChainFuse/packages/commit/be620a6c4894537462a1445962597c1feb12e2db) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#323](https://github.com/ChainFuse/packages/pull/323) [`7a6acf8`](https://github.com/ChainFuse/packages/commit/7a6acf8c2d715250bb93a5d0c1ca8e4a4a939f85) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#317](https://github.com/ChainFuse/packages/pull/317) [`ca7ff7a`](https://github.com/ChainFuse/packages/commit/ca7ff7afb496935838bbf6fef97561fbe52da80b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#319](https://github.com/ChainFuse/packages/pull/319) [`a989318`](https://github.com/ChainFuse/packages/commit/a989318307a29cf36114aad7fecd7db18e36c4c7) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

## 2.0.2

### Patch Changes

- [#307](https://github.com/ChainFuse/packages/pull/307) [`21b08ee`](https://github.com/ChainFuse/packages/commit/21b08ee34f24475cceb2d620d33360d2257db42e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump changesets/action

- [#306](https://github.com/ChainFuse/packages/pull/306) [`4016ed0`](https://github.com/ChainFuse/packages/commit/4016ed034e8ea5ff6fe6cb0cd3dfa5a49835d6db) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#308](https://github.com/ChainFuse/packages/pull/308) [`cfdf0c2`](https://github.com/ChainFuse/packages/commit/cfdf0c245439acb9cf443f8ce0af5ca767253765) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [#310](https://github.com/ChainFuse/packages/pull/310) [`c9de763`](https://github.com/ChainFuse/packages/commit/c9de7633604320c1df62a70344b97004802e75e9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#311](https://github.com/ChainFuse/packages/pull/311) [`e683d2f`](https://github.com/ChainFuse/packages/commit/e683d2f4d6434f07f5386cf820975ed5fb92fd5d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(): bump @babel/runtime, axios

- [#309](https://github.com/ChainFuse/packages/pull/309) [`4283e0c`](https://github.com/ChainFuse/packages/commit/4283e0c73f6ccab90dada493a13eaa4a94a2be96) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`af722b0`](https://github.com/ChainFuse/packages/commit/af722b0eaa76df772c87df65c4647101740c5c46) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix `isLocal` return type

## 2.0.1

### Patch Changes

- [`6018a65`](https://github.com/ChainFuse/packages/commit/6018a65edc5d6000051461a64c14592508388e3d) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix `caches` in NetHelpers

## 2.0.0

### Major Changes

- [`09bc9ed`](https://github.com/ChainFuse/packages/commit/09bc9edb022b02a8c978f13a9351bdcc5c9c60d0) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Dynamic import `cloudflare` typescript to reduce size

### Minor Changes

- [`2079019`](https://github.com/ChainFuse/packages/commit/2079019c765cea300190f4132ac271d600460dde) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): In `NetHelpers` `cfApi`, Allow passing in cache storage ref

### Patch Changes

- [#303](https://github.com/ChainFuse/packages/pull/303) [`5e69c5b`](https://github.com/ChainFuse/packages/commit/5e69c5b4f4d328e1226bb76cd74a96592be077d2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#300](https://github.com/ChainFuse/packages/pull/300) [`9a3d769`](https://github.com/ChainFuse/packages/commit/9a3d7693aec9c25bcab51e1c4d39a239db71ea86) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump prettier, typescript-eslint

- [#301](https://github.com/ChainFuse/packages/pull/301) [`46a7ffa`](https://github.com/ChainFuse/packages/commit/46a7ffacce077e06b72de94657dc059ec8242fd8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#298](https://github.com/ChainFuse/packages/pull/298) [`a310f56`](https://github.com/ChainFuse/packages/commit/a310f567f515863e143dcb4de04818d7a496a12c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript

- [#302](https://github.com/ChainFuse/packages/pull/302) [`5278600`](https://github.com/ChainFuse/packages/commit/527860064ec47c01008841a08c4f8f5c2c491bc9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 1.1.10

### Patch Changes

- [#295](https://github.com/ChainFuse/packages/pull/295) [`4a536ee`](https://github.com/ChainFuse/packages/commit/4a536ee767a4e3eec9324ce65d36c22612e5198c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/cache

## 1.1.9

### Patch Changes

- [#292](https://github.com/ChainFuse/packages/pull/292) [`8e00e50`](https://github.com/ChainFuse/packages/commit/8e00e504333a0c6d8dd52f2e56de80a8fe402b37) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/download-artifact

- [#291](https://github.com/ChainFuse/packages/pull/291) [`46ea371`](https://github.com/ChainFuse/packages/commit/46ea3717b58be79fe519fe89140ec9371936249f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic

## 1.1.8

### Patch Changes

- [#280](https://github.com/ChainFuse/packages/pull/280) [`b3e3585`](https://github.com/ChainFuse/packages/commit/b3e358516299e4b38b84f82a5005a686b177cf31) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/upload-artifact

- [#290](https://github.com/ChainFuse/packages/pull/290) [`6d86bac`](https://github.com/ChainFuse/packages/commit/6d86bacaabed28d0f34c376d9c14eae2579c9c28) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action, ossf/scorecard-action

- [#288](https://github.com/ChainFuse/packages/pull/288) [`3a07bd9`](https://github.com/ChainFuse/packages/commit/3a07bd9bc7544c0e5be075b3b26d25cdfce8f5ed) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, workers-ai-provider, openai

- [#285](https://github.com/ChainFuse/packages/pull/285) [`d70f505`](https://github.com/ChainFuse/packages/commit/d70f50554b631f248d73fffd7bdb73caeae1233d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump @demosjarco/prettier-config, @eslint/js, @types/eslint\_\_js, eslint, prettier, typescript-eslint

- [#286](https://github.com/ChainFuse/packages/pull/286) [`565ef61`](https://github.com/ChainFuse/packages/commit/565ef612279714f95e1d1567c0998a4eb8ec57e6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#284](https://github.com/ChainFuse/packages/pull/284) [`3b77cce`](https://github.com/ChainFuse/packages/commit/3b77cce195dcbc3635d155eb2ce93a5839b257f0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#287](https://github.com/ChainFuse/packages/pull/287) [`7cfef20`](https://github.com/ChainFuse/packages/commit/7cfef20a84359fde920208d4a22e389304f2d9ca) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump uuid

## 1.1.7

### Patch Changes

- [#276](https://github.com/ChainFuse/packages/pull/276) [`fc32524`](https://github.com/ChainFuse/packages/commit/fc32524bc99fedd95a8298429637d72112423a19) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#278](https://github.com/ChainFuse/packages/pull/278) [`80d6a4f`](https://github.com/ChainFuse/packages/commit/80d6a4f80fa2637695f46bf10971703fad849d25) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump lerna

- [#277](https://github.com/ChainFuse/packages/pull/277) [`c2fffd1`](https://github.com/ChainFuse/packages/commit/c2fffd17845b03de99892367f43b7631dadd280e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump tsx

## 1.1.6

### Patch Changes

- [#275](https://github.com/ChainFuse/packages/pull/275) [`3da0559`](https://github.com/ChainFuse/packages/commit/3da0559a767e6ec43252201721cea781dcbbe46d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/cache

- [#273](https://github.com/ChainFuse/packages/pull/273) [`3ab78b4`](https://github.com/ChainFuse/packages/commit/3ab78b4e93a23a4d7c5648d52f0b01b74f1329b5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump openai

## 1.1.5

### Patch Changes

- [#269](https://github.com/ChainFuse/packages/pull/269) [`61475d0`](https://github.com/ChainFuse/packages/commit/61475d0efe01435f4379a4ddbbb3b7259a4da455) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump step-security/harden-runner

- [#271](https://github.com/ChainFuse/packages/pull/271) [`bd32360`](https://github.com/ChainFuse/packages/commit/bd3236056defa74f4b2ba08ee306efe6a573f281) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#267](https://github.com/ChainFuse/packages/pull/267) [`0b95dc0`](https://github.com/ChainFuse/packages/commit/0b95dc0b16574cb20d10ea3f097b7a60ae74fba8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump prettier, typescript-eslint

- [#270](https://github.com/ChainFuse/packages/pull/270) [`31cfe0a`](https://github.com/ChainFuse/packages/commit/31cfe0a96e358a86d423ec7d6b775cc041685818) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @changesets/changelog-github, @changesets/cli

- [#263](https://github.com/ChainFuse/packages/pull/263) [`182b427`](https://github.com/ChainFuse/packages/commit/182b427889cf177e2e5656cd4cbda868d11bfaff) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#268](https://github.com/ChainFuse/packages/pull/268) [`1ce3757`](https://github.com/ChainFuse/packages/commit/1ce3757d74dea55f76bd75224514faeffc778b4e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#264](https://github.com/ChainFuse/packages/pull/264) [`83e8efd`](https://github.com/ChainFuse/packages/commit/83e8efd629d2aa735f62d7768312ace920e7ebd1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

## 1.1.4

### Patch Changes

- [#255](https://github.com/ChainFuse/packages/pull/255) [`6530ed5`](https://github.com/ChainFuse/packages/commit/6530ed5c6c7232599165f37c9f7eb35573ee77de) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/google, ai, workers-ai-provider

- [#256](https://github.com/ChainFuse/packages/pull/256) [`75ac277`](https://github.com/ChainFuse/packages/commit/75ac277d4f1eab22599365d32e79938d57bbbeca) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump cloudflare

- [#258](https://github.com/ChainFuse/packages/pull/258) [`a472081`](https://github.com/ChainFuse/packages/commit/a472081c8f7f6125abea4d3b1154240a84d48f9d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, prettier, typescript-eslint

- [#259](https://github.com/ChainFuse/packages/pull/259) [`959a948`](https://github.com/ChainFuse/packages/commit/959a948bb255ff4576c3a2b6ae2bc864c04765f1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @discordjs/rest

- [#257](https://github.com/ChainFuse/packages/pull/257) [`519f6eb`](https://github.com/ChainFuse/packages/commit/519f6eb84f3ecb8543d7e9bc5d6f6870cd237690) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

## 1.1.3

### Patch Changes

- [#253](https://github.com/ChainFuse/packages/pull/253) [`36c549c`](https://github.com/ChainFuse/packages/commit/36c549ca8e63097f00a4c3c9be523cc0968f6966) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/google, ai, openai

- [#252](https://github.com/ChainFuse/packages/pull/252) [`359aebe`](https://github.com/ChainFuse/packages/commit/359aebeeaff8b9d1e9848dfc4f8d499c6d9a2a85) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#250](https://github.com/ChainFuse/packages/pull/250) [`56eb304`](https://github.com/ChainFuse/packages/commit/56eb304b311fb87a83a25bc56291aa27fcfb9d65) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#251](https://github.com/ChainFuse/packages/pull/251) [`6151b55`](https://github.com/ChainFuse/packages/commit/6151b553963087f36244468f30559efd19cb6355) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 1.1.2

### Patch Changes

- [#239](https://github.com/ChainFuse/packages/pull/239) [`64f3ca8`](https://github.com/ChainFuse/packages/commit/64f3ca88764b0a7d94f8617ba3d86f470624ea6c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#240](https://github.com/ChainFuse/packages/pull/240) [`d7e4196`](https://github.com/ChainFuse/packages/commit/d7e419619bc020f1ec72c03cc166dc606b790b11) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#241](https://github.com/ChainFuse/packages/pull/241) [`382ee7b`](https://github.com/ChainFuse/packages/commit/382ee7be06b8bbf9231e95b65e90ad7dc5a26f22) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 1.1.1

### Patch Changes

- [#235](https://github.com/ChainFuse/packages/pull/235) [`a9c7c82`](https://github.com/ChainFuse/packages/commit/a9c7c824230e20c7e6c1ea33d8042ced4fe7b277) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/google, ai

## 1.1.0

### Minor Changes

- [`cc0bce2`](https://github.com/ChainFuse/packages/commit/cc0bce2a9654fdb0e3d142c7adb9fd52594b9ac1) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add local checking through metadata

### Patch Changes

- [#230](https://github.com/ChainFuse/packages/pull/230) [`96951ed`](https://github.com/ChainFuse/packages/commit/96951ed6500340c85d9015d33a17c0a084f359bd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/setup-node

- [#229](https://github.com/ChainFuse/packages/pull/229) [`3f7543f`](https://github.com/ChainFuse/packages/commit/3f7543f93a65074eb0078d8b667c63f033527a8f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#231](https://github.com/ChainFuse/packages/pull/231) [`1dd4a98`](https://github.com/ChainFuse/packages/commit/1dd4a988d3aa161da5ced30ac2bc58805c47a58d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai

- [#234](https://github.com/ChainFuse/packages/pull/234) [`fa58bc1`](https://github.com/ChainFuse/packages/commit/fa58bc129ee1099923c0c2df0cdeb7d19b6eab33) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#232](https://github.com/ChainFuse/packages/pull/232) [`a1e0887`](https://github.com/ChainFuse/packages/commit/a1e0887735888ab19d4e673d0f5eea1271efc13f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

## 1.0.2

### Patch Changes

- [#223](https://github.com/ChainFuse/packages/pull/223) [`7f511f1`](https://github.com/ChainFuse/packages/commit/7f511f1057668478a4c5d23f1866c3bc0e53914e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump dependabot/fetch-metadata

- [#222](https://github.com/ChainFuse/packages/pull/222) [`051612e`](https://github.com/ChainFuse/packages/commit/051612e30b19469c2b4ab6bbea6f359a23707eb1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#224](https://github.com/ChainFuse/packages/pull/224) [`70d6f6a`](https://github.com/ChainFuse/packages/commit/70d6f6a52e0db71cb1933bcb515af72dcb8de475) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#226](https://github.com/ChainFuse/packages/pull/226) [`9b54a0e`](https://github.com/ChainFuse/packages/commit/9b54a0e06e8418cb01b3e3f35c61bc501c8cb282) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint

- [#227](https://github.com/ChainFuse/packages/pull/227) [`39e774c`](https://github.com/ChainFuse/packages/commit/39e774cc23b5b46d44dbb1f5b177c9f37ef6d04e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#225](https://github.com/ChainFuse/packages/pull/225) [`76ecc99`](https://github.com/ChainFuse/packages/commit/76ecc99c53b488cb9643c786302c6fd063acebd4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`6dee857`](https://github.com/ChainFuse/packages/commit/6dee85736cf432d237d133537b10518b717a2396) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix non node base64

## 1.0.1

### Patch Changes

- [#214](https://github.com/ChainFuse/packages/pull/214) [`db06cc7`](https://github.com/ChainFuse/packages/commit/db06cc7a13c7164e178c887684d7426581bc5e4b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump step-security/harden-runner, github/codeql-action

- [#220](https://github.com/ChainFuse/packages/pull/220) [`97a13ad`](https://github.com/ChainFuse/packages/commit/97a13addde86c29e29b6c0a9ad6b0f212a09a512) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#218](https://github.com/ChainFuse/packages/pull/218) [`50be46f`](https://github.com/ChainFuse/packages/commit/50be46f2c30ca78bf243da7f29956a434580bfa8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#216](https://github.com/ChainFuse/packages/pull/216) [`a90b4ac`](https://github.com/ChainFuse/packages/commit/a90b4ac5f7a85cad85266ffd57bf1017a14d10af) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#217](https://github.com/ChainFuse/packages/pull/217) [`eb70182`](https://github.com/ChainFuse/packages/commit/eb70182cb4103acd6241a87591bfa7010c415d17) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 1.0.0

### Major Changes

- [`b401f58`](https://github.com/ChainFuse/packages/commit/b401f582f6bc6c7d5a21053c5abe08251383f69d) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(drop): Drop `bufferFromHex()` for `hexToBuffer()`

### Minor Changes

- [`368c34b`](https://github.com/ChainFuse/packages/commit/368c34b0b7d0bd1702b07d135fdcaefd9f6e8c0e) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add base64 support to UUIDs

### Patch Changes

- [#209](https://github.com/ChainFuse/packages/pull/209) [`cce3686`](https://github.com/ChainFuse/packages/commit/cce368675ec7f75d12da69401f2cd672484866a8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, ai

- [#213](https://github.com/ChainFuse/packages/pull/213) [`c544f21`](https://github.com/ChainFuse/packages/commit/c544f2146c7c660ec9d214128bf6af368b07d942) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/openai-compatible

- [#212](https://github.com/ChainFuse/packages/pull/212) [`6b1128c`](https://github.com/ChainFuse/packages/commit/6b1128cd0124d1053db8f3a694ed11154dbd4596) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump cloudflare

- [#211](https://github.com/ChainFuse/packages/pull/211) [`13a9c41`](https://github.com/ChainFuse/packages/commit/13a9c41229b4a8fabaeef5790aa4d18d87e62ed3) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#210](https://github.com/ChainFuse/packages/pull/210) [`07822f3`](https://github.com/ChainFuse/packages/commit/07822f31ba7a6a8ea05d698822f2fdf8e7a1eb5a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

## 0.7.0

### Minor Changes

- [`d713f15`](https://github.com/ChainFuse/packages/commit/d713f153884cb167b1a5148866530180a38eaeeb) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add icon cdn support to `DiscordHelpers`

### Patch Changes

- [#203](https://github.com/ChainFuse/packages/pull/203) [`669b7e1`](https://github.com/ChainFuse/packages/commit/669b7e1d72624d0a85233178411b1b2f25522ae6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump step-security/harden-runner, github/codeql-action

- [#204](https://github.com/ChainFuse/packages/pull/204) [`8361911`](https://github.com/ChainFuse/packages/commit/8361911d62bcf739d1541d2af5686610929e112d) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#206](https://github.com/ChainFuse/packages/pull/206) [`09747e1`](https://github.com/ChainFuse/packages/commit/09747e110a1ee1e44f2fbedc280d705a2b450c5e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint

- [#205](https://github.com/ChainFuse/packages/pull/205) [`85ca8cf`](https://github.com/ChainFuse/packages/commit/85ca8cf4e9508a71e920cd89df122c2f37b3f7d0) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#207](https://github.com/ChainFuse/packages/pull/207) [`02fbeb3`](https://github.com/ChainFuse/packages/commit/02fbeb352e92e0ea2e701f22c7509e032a128724) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump uuid

## 0.6.0

### Minor Changes

- [`be0f311`](https://github.com/ChainFuse/packages/commit/be0f311393dbe03b41eb22f78913f0c79074dc80) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add DNS helper

### Patch Changes

- [#197](https://github.com/ChainFuse/packages/pull/197) [`35bfbf2`](https://github.com/ChainFuse/packages/commit/35bfbf22a328ea1bb2914ca2d741b84927c46f61) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/upload-artifact

- [#198](https://github.com/ChainFuse/packages/pull/198) [`c4506bc`](https://github.com/ChainFuse/packages/commit/c4506bc7297e78a069b8710faaadc30337f58763) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible, ai, openai

- [#195](https://github.com/ChainFuse/packages/pull/195) [`d0a5ebd`](https://github.com/ChainFuse/packages/commit/d0a5ebdb862f34cdb3413ab2ca2cce93ff89249c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/openai, ai

- [#191](https://github.com/ChainFuse/packages/pull/191) [`0900004`](https://github.com/ChainFuse/packages/commit/0900004c70502780a1627e45f9b275eba0093930) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump ai

- [#192](https://github.com/ChainFuse/packages/pull/192) [`e183a4d`](https://github.com/ChainFuse/packages/commit/e183a4df62c19ea318ac5c4b746353f54003733e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript-eslint

- [#199](https://github.com/ChainFuse/packages/pull/199) [`b856d7e`](https://github.com/ChainFuse/packages/commit/b856d7ef26c707ecee6713548f097dd3334d0a19) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump typescript

- [#196](https://github.com/ChainFuse/packages/pull/196) [`e9b7508`](https://github.com/ChainFuse/packages/commit/e9b7508714817b1ef4fa579c009626a555a424c2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#200](https://github.com/ChainFuse/packages/pull/200) [`dbb0d04`](https://github.com/ChainFuse/packages/commit/dbb0d048103ece11ca5cc4c5899f11834be956ec) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#193](https://github.com/ChainFuse/packages/pull/193) [`c98d0da`](https://github.com/ChainFuse/packages/commit/c98d0da8a5908ad671b576f72481ba2a4ae05b71) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump uuid

## 0.5.0

### Minor Changes

- [#159](https://github.com/ChainFuse/packages/pull/159) [`2047cf2`](https://github.com/ChainFuse/packages/commit/2047cf292738159ff97e760cc4c26db4a1231554) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Uniquely generate colors from ids

### Patch Changes

- [`12fdd36`](https://github.com/ChainFuse/packages/commit/12fdd36f81dfe6bf8d065b76a2c89e26b3636efd) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump actions/upload-artifact

- [#165](https://github.com/ChainFuse/packages/pull/165) [`cab3b0d`](https://github.com/ChainFuse/packages/commit/cab3b0de3f55732466ccaaf35e7bec9078363083) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/cache

- [#166](https://github.com/ChainFuse/packages/pull/166) [`8d1e80d`](https://github.com/ChainFuse/packages/commit/8d1e80da8b5785ada7f2f2ed848c20ef3ec17f9e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [`15dc08d`](https://github.com/ChainFuse/packages/commit/15dc08d5ef0cd6496db3eec6e43852a3ae31711c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump github/codeql-action

- [#170](https://github.com/ChainFuse/packages/pull/170) [`05c7b68`](https://github.com/ChainFuse/packages/commit/05c7b6815ad23edddd42c08908dd96261d49e290) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#186](https://github.com/ChainFuse/packages/pull/186) [`63e304d`](https://github.com/ChainFuse/packages/commit/63e304d48e67d1252c30441794e0b6495773a5e1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @ai-sdk/azure, @ai-sdk/openai, ai

- [#188](https://github.com/ChainFuse/packages/pull/188) [`be25fb1`](https://github.com/ChainFuse/packages/commit/be25fb18d57442bf11cdd152aebfc08a02f98f27) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump openai

- [`3a57cd8`](https://github.com/ChainFuse/packages/commit/3a57cd8e0bec78c8f1c4b883cb410b280cf0eba7) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @ai-sdk/anthropic, @ai-sdk/azure, @ai-sdk/openai, ai

- [`78682b0`](https://github.com/ChainFuse/packages/commit/78682b091f479a0a0016fb731f82d287a602a25c) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump chalk

- [`52c34b9`](https://github.com/ChainFuse/packages/commit/52c34b94b7101f72610183353822962c46b638a9) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump typescript-eslint

- [#172](https://github.com/ChainFuse/packages/pull/172) [`c10c465`](https://github.com/ChainFuse/packages/commit/c10c4650f76adf8beccb2e2aa82c3008a75bfd6b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#157](https://github.com/ChainFuse/packages/pull/157) [`4b49965`](https://github.com/ChainFuse/packages/commit/4b49965c93a65539b5cd134d5c48b42ae0d8e999) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#164](https://github.com/ChainFuse/packages/pull/164) [`7c58170`](https://github.com/ChainFuse/packages/commit/7c581703c77d9c6d18d768001fa9772c1ef830e6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump prettier, typescript-eslint

- [`df04bc4`](https://github.com/ChainFuse/packages/commit/df04bc4571e6f8594ef118ddd26dbc56a329e065) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @discordjs/rest

- [`2c08e1e`](https://github.com/ChainFuse/packages/commit/2c08e1e149fb8af3d49b054c364164ddf0f16e33) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @changesets/cli

- [`34bdd7b`](https://github.com/ChainFuse/packages/commit/34bdd7be49e1cc82121961b5c902e620780e8474) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-patch): bump @swc/core

- [#163](https://github.com/ChainFuse/packages/pull/163) [`4b288b9`](https://github.com/ChainFuse/packages/commit/4b288b9d4cba2e9b82401b8318b015fa2873f4cc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @swc/core

- [#187](https://github.com/ChainFuse/packages/pull/187) [`1b39092`](https://github.com/ChainFuse/packages/commit/1b39092bb37a8bd7f3776043a927e525c6c8c2ea) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

- [#167](https://github.com/ChainFuse/packages/pull/167) [`73d4c39`](https://github.com/ChainFuse/packages/commit/73d4c3927d7c1b362ff3acd36f5beb59ca42bd22) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [`88bf4c9`](https://github.com/ChainFuse/packages/commit/88bf4c9e95278e97395b047789ac2ed550426bbc) Thanks [@dependabot[bot]](https://github.com/dependabot%5Bbot%5D)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#169](https://github.com/ChainFuse/packages/pull/169) [`3330f0e`](https://github.com/ChainFuse/packages/commit/3330f0ef94a02e227e1b336dbeca612715920aaf) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#156](https://github.com/ChainFuse/packages/pull/156) [`0bf95a3`](https://github.com/ChainFuse/packages/commit/0bf95a3deafef3eed5bb1d1aa3644701bf5e0224) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 0.4.1

### Patch Changes

- [`8d4a4e2`](https://github.com/ChainFuse/packages/commit/8d4a4e2b34f854e965cae92a8686bd243eda01fd) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): New type to match how D1 returns blob buffers

## 0.4.0

### Minor Changes

- [`2d0da49`](https://github.com/ChainFuse/packages/commit/2d0da4912ff941a22c070984857d2690596b2556) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Allow passing in additional options to discord rest

### Patch Changes

- [#150](https://github.com/ChainFuse/packages/pull/150) [`adfff7f`](https://github.com/ChainFuse/packages/commit/adfff7ffa67770b20ca4d8147cf5074b0d09566b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump github/codeql-action, actions/dependency-review-action

- [#154](https://github.com/ChainFuse/packages/pull/154) [`35f4e9b`](https://github.com/ChainFuse/packages/commit/35f4e9bb6e68f09a6fb5d105251822beb9427c36) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump prettier, typescript-eslint

- [#152](https://github.com/ChainFuse/packages/pull/152) [`3fb9637`](https://github.com/ChainFuse/packages/commit/3fb96378ff378c48c96da443536f0cacfd6d3c7f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#148](https://github.com/ChainFuse/packages/pull/148) [`ab944a8`](https://github.com/ChainFuse/packages/commit/ab944a8a6859c0770bbf99b9ff362c92f2d16db1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @swc/core, typescript

- [#153](https://github.com/ChainFuse/packages/pull/153) [`0476f5a`](https://github.com/ChainFuse/packages/commit/0476f5ac868a64e05a9e047e3cea25a12e2a1b04) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node

- [`fda5ccc`](https://github.com/ChainFuse/packages/commit/fda5ccc1689d08e287135cf71981a46d1c879654) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Fix upstream buffer changes

## 0.3.1

### Patch Changes

- [#143](https://github.com/ChainFuse/packages/pull/143) [`2c1a370`](https://github.com/ChainFuse/packages/commit/2c1a3705d12f08a9e76ad7e668acfdf34e35fbe8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump step-security/harden-runner

- [#142](https://github.com/ChainFuse/packages/pull/142) [`4695f56`](https://github.com/ChainFuse/packages/commit/4695f5659e7d4a374876cd7a52638e91289b480a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#141](https://github.com/ChainFuse/packages/pull/141) [`a2b1b7e`](https://github.com/ChainFuse/packages/commit/a2b1b7e2cbb6cc6ee5caf09182a6f5cd9ddd7c2a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

## 0.3.0

### Minor Changes

- [#139](https://github.com/ChainFuse/packages/pull/139) [`5b24df5`](https://github.com/ChainFuse/packages/commit/5b24df56453695374df5a387518f1f96239c2348) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add discord snowflake to date

### Patch Changes

- [#138](https://github.com/ChainFuse/packages/pull/138) [`0839dba`](https://github.com/ChainFuse/packages/commit/0839dba840eb1106785f9d79e344fd1a15c208b1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(): bump @eslint/plugin-kit

## 0.2.0

### Minor Changes

- [`7fa2007`](https://github.com/ChainFuse/packages/commit/7fa20072be6070fd72ab3eb631e32f84ce28c035) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Added discord helpers

### Patch Changes

- [#137](https://github.com/ChainFuse/packages/pull/137) [`9e007d0`](https://github.com/ChainFuse/packages/commit/9e007d06c132d130cc9a8939dd219fef704ade89) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

## 0.1.8

### Patch Changes

- [#134](https://github.com/ChainFuse/packages/pull/134) [`a4e0f50`](https://github.com/ChainFuse/packages/commit/a4e0f50fa8d040cce1f6ee8d24448d4c3b293e0e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump microsoft/security-devops-action, github/codeql-action

- [#130](https://github.com/ChainFuse/packages/pull/130) [`1a8e196`](https://github.com/ChainFuse/packages/commit/1a8e196512f5c1d4ce056c288af77898fc318ffd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#128](https://github.com/ChainFuse/packages/pull/128) [`a48bd27`](https://github.com/ChainFuse/packages/commit/a48bd27fca77b2a3886be20be94fc0a245de14a9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @swc/core

- [#129](https://github.com/ChainFuse/packages/pull/129) [`a279041`](https://github.com/ChainFuse/packages/commit/a27904139a3417888a9e788f12cb01f9617d9ba6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @cloudflare/workers-types

- [#131](https://github.com/ChainFuse/packages/pull/131) [`3c360b1`](https://github.com/ChainFuse/packages/commit/3c360b123db14fbf1028ce878e950c1b67d33096) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump uuid

- [`6a4161d`](https://github.com/ChainFuse/packages/commit/6a4161d319895b1d7a86c298477ede8aa468c6e0) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Stop using depreciated functions in `BufferHelpers`

## 0.1.7

### Patch Changes

- [#126](https://github.com/ChainFuse/packages/pull/126) [`6a37aba`](https://github.com/ChainFuse/packages/commit/6a37aba09191ba30b3ad8f379347ac5265449f3b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#124](https://github.com/ChainFuse/packages/pull/124) [`32c2e77`](https://github.com/ChainFuse/packages/commit/32c2e77ef7f835064feed902c335bc3df838cd2c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @swc/core

- [#125](https://github.com/ChainFuse/packages/pull/125) [`270eabe`](https://github.com/ChainFuse/packages/commit/270eabec9fa043f440ab51a6308f316a90816dec) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node

## 0.1.6

### Patch Changes

- [#122](https://github.com/ChainFuse/packages/pull/122) [`549c059`](https://github.com/ChainFuse/packages/commit/549c05928a89bd740efe253db45fa2ecaa7c7ae9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint

- [#123](https://github.com/ChainFuse/packages/pull/123) [`a16fa15`](https://github.com/ChainFuse/packages/commit/a16fa152b0da45f91848e83ccf09cd8f04f4a8f4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump lerna

- [#120](https://github.com/ChainFuse/packages/pull/120) [`79928ba`](https://github.com/ChainFuse/packages/commit/79928ba49c2c7416146d7d959046a5f797796d8f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#121](https://github.com/ChainFuse/packages/pull/121) [`7d683a1`](https://github.com/ChainFuse/packages/commit/7d683a1d5efb10a4670eb81f47c18f67c89ac188) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

## 0.1.5

### Patch Changes

- [#110](https://github.com/ChainFuse/packages/pull/110) [`0502124`](https://github.com/ChainFuse/packages/commit/050212474f8694cc4b18f748352fadc214d0ca24) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/checkout

## 0.1.4

### Patch Changes

- [#109](https://github.com/ChainFuse/packages/pull/109) [`658e13a`](https://github.com/ChainFuse/packages/commit/658e13a6abbda5eba10aea2c1e248ae08fce9c3c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/dependency-review-action

- [#108](https://github.com/ChainFuse/packages/pull/108) [`d43e8c2`](https://github.com/ChainFuse/packages/commit/d43e8c2d20cef43ab0dc2948d9375504ecb96286) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/setup-node

- [#113](https://github.com/ChainFuse/packages/pull/113) [`d5a3a0b`](https://github.com/ChainFuse/packages/commit/d5a3a0b334d2038ff9659a2245bad668ddf7b8fc) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#111](https://github.com/ChainFuse/packages/pull/111) [`7ca400a`](https://github.com/ChainFuse/packages/commit/7ca400ab5332d4b59f6ef91d44423222f7e40c7a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#115](https://github.com/ChainFuse/packages/pull/115) [`70b8a98`](https://github.com/ChainFuse/packages/commit/70b8a9841fbdea6de1a1e66c6363a7fdc335b2ef) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump @types/node, @cloudflare/workers-types

- [#114](https://github.com/ChainFuse/packages/pull/114) [`df512c0`](https://github.com/ChainFuse/packages/commit/df512c0b9db85c1cde5e8156cefe05944dc433d9) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-major): bump uuid

## 0.1.3

### Patch Changes

- [#103](https://github.com/ChainFuse/packages/pull/103) [`8dfa7de`](https://github.com/ChainFuse/packages/commit/8dfa7dedd85ddfd685a3b5b07e8149ad7a0a5865) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/dependency-review-action

- [#101](https://github.com/ChainFuse/packages/pull/101) [`31ca3d6`](https://github.com/ChainFuse/packages/commit/31ca3d676e858641b01252ee1bf4c27515a74178) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/cache

- [#102](https://github.com/ChainFuse/packages/pull/102) [`cfd2c1e`](https://github.com/ChainFuse/packages/commit/cfd2c1ef18be99f0cc4e42edcec7a91a08713900) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump github/codeql-action

- [#106](https://github.com/ChainFuse/packages/pull/106) [`e8c5213`](https://github.com/ChainFuse/packages/commit/e8c52132b61e94c1a8dadfe52e05de9644c37610) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#104](https://github.com/ChainFuse/packages/pull/104) [`64268ef`](https://github.com/ChainFuse/packages/commit/64268efc485da4d673d5f0aaccab0151b13adaa1) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#98](https://github.com/ChainFuse/packages/pull/98) [`2ea15f9`](https://github.com/ChainFuse/packages/commit/2ea15f9669817cbe874515abc85e382a617c7528) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#105](https://github.com/ChainFuse/packages/pull/105) [`5cd5b8d`](https://github.com/ChainFuse/packages/commit/5cd5b8dc94b9d80929f75db1f021086b3710c8fb) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 0.1.2

### Patch Changes

- [#96](https://github.com/ChainFuse/packages/pull/96) [`002a7e6`](https://github.com/ChainFuse/packages/commit/002a7e6f11e04a62b4b84fa88aab557f253c2093) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump changesets/action

- [#95](https://github.com/ChainFuse/packages/pull/95) [`69c676d`](https://github.com/ChainFuse/packages/commit/69c676d6aa63ebcf26ed101a43ba55ca1099d100) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#94](https://github.com/ChainFuse/packages/pull/94) [`18d7136`](https://github.com/ChainFuse/packages/commit/18d7136f77e4124b1e2fe1b754cf38adfd31b121) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

## 0.1.1

### Patch Changes

- [#88](https://github.com/ChainFuse/packages/pull/88) [`42e210a`](https://github.com/ChainFuse/packages/commit/42e210a5dfa97eebf24d6ff59e407398fac21cb2) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/checkout

- [#89](https://github.com/ChainFuse/packages/pull/89) [`7cfff57`](https://github.com/ChainFuse/packages/commit/7cfff576202266b79a739264c1a415ab6d5b024f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/upload-artifact

- [#86](https://github.com/ChainFuse/packages/pull/86) [`72c59b6`](https://github.com/ChainFuse/packages/commit/72c59b6f22c1f0e33f8879a813e467654eb92014) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/cache

- [#87](https://github.com/ChainFuse/packages/pull/87) [`57405fc`](https://github.com/ChainFuse/packages/commit/57405fce972a7221c9a41cd4306172d8071bef5f) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#83](https://github.com/ChainFuse/packages/pull/83) [`bc68fdb`](https://github.com/ChainFuse/packages/commit/bc68fdb28250a5d3a2eef8ff897513db17a80b3e) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#84](https://github.com/ChainFuse/packages/pull/84) [`28090c1`](https://github.com/ChainFuse/packages/commit/28090c1961d366d3a1d3b50b86c6d17b79dbaabd) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @changesets/cli

- [#90](https://github.com/ChainFuse/packages/pull/90) [`8528fd5`](https://github.com/ChainFuse/packages/commit/8528fd54cb9044f1fb5c8eed15a90ea4fed79f78) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core, typescript

- [#91](https://github.com/ChainFuse/packages/pull/91) [`5107e6b`](https://github.com/ChainFuse/packages/commit/5107e6b0cec0d983c16f4e24534715587fa76cbe) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

- [#93](https://github.com/ChainFuse/packages/pull/93) [`222e3f4`](https://github.com/ChainFuse/packages/commit/222e3f4dc6ff6bc0413629845a8e0a4cb5f6a596) Thanks [@demosjarco](https://github.com/demosjarco)! - Use built in `TextEncoder` instead of map

## 0.1.0

### Minor Changes

- [#81](https://github.com/ChainFuse/packages/pull/81) [`302dda6`](https://github.com/ChainFuse/packages/commit/302dda6cbc444deac4d170b4565b42767e6bdbd1) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(feat): Add base64 to buffer helpers

### Patch Changes

- [#79](https://github.com/ChainFuse/packages/pull/79) [`844a29a`](https://github.com/ChainFuse/packages/commit/844a29a40270fe0a825438e328b21cd61855e55b) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): refactor method name

## 0.0.10

### Patch Changes

- [#74](https://github.com/ChainFuse/packages/pull/74) [`34e5a73`](https://github.com/ChainFuse/packages/commit/34e5a737a68660920bf23f726809b833398d9f6c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#76](https://github.com/ChainFuse/packages/pull/76) [`4a2368e`](https://github.com/ChainFuse/packages/commit/4a2368e7a8ec807168fcba971af7231d82ebea76) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

- [#75](https://github.com/ChainFuse/packages/pull/75) [`a04eb9f`](https://github.com/ChainFuse/packages/commit/a04eb9f7efc66983d39761fa32ccd6e98b492c98) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

## 0.0.9

### Patch Changes

- [`af3ba01`](https://github.com/ChainFuse/packages/commit/af3ba011968fb84d96d9f8b9ffeb9e9903fb1196) Thanks [@demosjarco](https://github.com/demosjarco)! - helpers(fix): Make `init` optional (following fetch spec)

## 0.0.8

### Patch Changes

- [#70](https://github.com/ChainFuse/packages/pull/70) [`3e0a4c1`](https://github.com/ChainFuse/packages/commit/3e0a4c1519c9fbcb9e0fc0189a75f99ec6492925) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/checkout

- [#71](https://github.com/ChainFuse/packages/pull/71) [`3582ce6`](https://github.com/ChainFuse/packages/commit/3582ce60728d789e23d17aa1494824982be9569a) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 0.0.7

### Patch Changes

- [#64](https://github.com/ChainFuse/packages/pull/64) [`5af1bb2`](https://github.com/ChainFuse/packages/commit/5af1bb2204d37207b9fca4a9585a32b776be06b5) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump actions/setup-node

- [#63](https://github.com/ChainFuse/packages/pull/63) [`db37828`](https://github.com/ChainFuse/packages/commit/db3782894d1d7a32e00b6e363a0f39a1be4f234b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#67](https://github.com/ChainFuse/packages/pull/67) [`d8152f8`](https://github.com/ChainFuse/packages/commit/d8152f86fb7b7b04ee471b24fb162fe080958bb6) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#65](https://github.com/ChainFuse/packages/pull/65) [`065bf9f`](https://github.com/ChainFuse/packages/commit/065bf9fd17c5f9188ba1bd9cd9f093dad0bfff50) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

- [#69](https://github.com/ChainFuse/packages/pull/69) [`e7d25e6`](https://github.com/ChainFuse/packages/commit/e7d25e6f3cc356b1f159a7d6cb2830e2be5ef237) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @types/node, @cloudflare/workers-types

## 0.0.6

### Patch Changes

- [#58](https://github.com/ChainFuse/packages/pull/58) [`344c67a`](https://github.com/ChainFuse/packages/commit/344c67a5b50173295bf5e5084e44b3f7d8e26f67) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

- [#57](https://github.com/ChainFuse/packages/pull/57) [`e451b95`](https://github.com/ChainFuse/packages/commit/e451b95b0f0f810f8e9700327d81291e9f0bdaaf) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump typescript-eslint

## 0.0.5

### Patch Changes

- [`d147b1e`](https://github.com/ChainFuse/packages/commit/d147b1ec79cdcaae196d7f8462dded4481db8a3d) Thanks [@demosjarco](https://github.com/demosjarco)! - Don't dynamic import cloudflare lib

## 0.0.4

### Patch Changes

- [#29](https://github.com/ChainFuse/packages/pull/29) [`f51f1c3`](https://github.com/ChainFuse/packages/commit/f51f1c3b6a45f59237967b36c081f85a31df536b) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump actions/upload-artifact

- [#52](https://github.com/ChainFuse/packages/pull/52) [`610bd28`](https://github.com/ChainFuse/packages/commit/610bd281ca6651877c6842585f4bd6b2ca7d09d8) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump step-security/harden-runner

- [#33](https://github.com/ChainFuse/packages/pull/33) [`fc006de`](https://github.com/ChainFuse/packages/commit/fc006defa81f09b5760df0fe9b05c2a2ccc96f24) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @eslint/js, eslint, typescript-eslint

- [#48](https://github.com/ChainFuse/packages/pull/48) [`6c5df8a`](https://github.com/ChainFuse/packages/commit/6c5df8a5f8fc33e5a6454b301f719599beb5e2f4) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump @swc/core, typescript

- [#51](https://github.com/ChainFuse/packages/pull/51) [`79c21d0`](https://github.com/ChainFuse/packages/commit/79c21d0de327a6adf49c6c51dac39a0bcad80f78) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @swc/core

## 0.0.3

### Patch Changes

- [#31](https://github.com/ChainFuse/packages/pull/31) [`a219287`](https://github.com/ChainFuse/packages/commit/a2192875aa5d011d2d4eeb1c099f5c5094f6d58c) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump @types/node

- [`6e67831`](https://github.com/ChainFuse/packages/commit/6e678310274e8fcf05ca763516fcd2f509951b4e) Thanks [@demosjarco](https://github.com/demosjarco)! - Include LICENSE inside each package

## 0.0.2

### Patch Changes

- [#30](https://github.com/ChainFuse/packages/pull/30) [`68b3ce3`](https://github.com/ChainFuse/packages/commit/68b3ce345877e3f160cf19eb313d27fe11c44c33) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-patch): bump github/codeql-action

## 0.0.1

### Patch Changes

- [`2530142`](https://github.com/ChainFuse/packages/commit/2530142143d4c3afd5283928d9f7dca314cba48c) Thanks [@demosjarco](https://github.com/demosjarco)! - Initial release

- [#37](https://github.com/ChainFuse/packages/pull/37) [`2e95175`](https://github.com/ChainFuse/packages/commit/2e95175a28977c52b32e826f50e52506b00fbf05) Thanks [@dependabot](https://github.com/apps/dependabot)! - deps(semver-minor): bump step-security/harden-runner
