# Reproduction for cloudflare/vinext#749

Minimal reproduction for "No such module db" error on vinext 0.0.35+.

## Setup

```bash
npm install
```

## Reproduce

```bash
# Works on 0.0.33
npm install vinext@0.0.33
npx vinext build    # succeeds
wrangler deploy     # succeeds

# Fails on 0.0.35+
npm install vinext@0.0.38
npx vinext build    # succeeds
wrangler deploy     # ERROR: No such module "db"
```

## Key files

- `db/index.ts` — exports `getDb()` using `@/db` path alias
- `lib/cron.ts` — imports from `@/db`
- `worker-entry.ts` — custom entry that imports `@/lib/cron` (transitively imports `@/db`)
- `wrangler.jsonc` — sets `"main": "./worker-entry.ts"`

The `@/` path alias maps to the project root via `tsconfig.json` paths.
