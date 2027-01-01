<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Content writing rules (always apply)

All user-facing writing (guides, blog posts, page copy, meta descriptions, CTAs, form labels) must follow these rules every time:

- **No dashes of any kind.** Never use em dashes (—), en dashes (–), double hyphens (---), or hyphenated compounds in prose. Write ranges as "5 to 7 days", breaks as commas, periods, or colons. Examples: "one time" not "one-time", "follow up" not "follow-up", "mobile first" not "mobile-first", "step by step" not "step-by-step".
- **Natural, human tone.** Write like a person talking to a customer: short sentences, plain words, no AI-sounding constructions, no filler phrases, no hype stacking.
- Hyphens are still fine where they are part of a name or identifier (URLs, slugs, code, class names, proper nouns like "Google Play", technical headers like "Content-Type"). The rule applies to prose only.
- After writing or editing any content file, check the diff for —, –, ---, and hyphenated compounds before finishing.
