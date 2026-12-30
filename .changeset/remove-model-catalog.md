---
'@chainfuse/types': major
---

Remove `@chainfuse/types/ai-tools` and everything under it: the model enums, their Zod schemas and types, the default models, and the Azure and Workers AI catalogs. Models are now chosen by Flagship flags and automatic routing. Also drops the unused `validator` dependency
