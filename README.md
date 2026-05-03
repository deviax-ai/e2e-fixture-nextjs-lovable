# lovable-saas-landing

Next.js landing page built with Lovable. Phase 2 wildcard fixture for
the [Deviax](https://github.com/deviax-ai/aura_deploy) e2e matrix —
exercises the **AI-source patina** axis (Lovable-style export).

## Run locally

```sh
npm install
npm run dev   # http://localhost:3000
```

## Routes

- `/` → server-rendered features list
- `/api/health` → 200 ok

## Seeded vibe-problems (Lovable-flavored)

| File | What's wrong |
|---|---|
| `app/page.tsx` | Hardcoded `SUPABASE_URL` + `SUPABASE_ANON_KEY` literals inlined into the bundle. Lovable's typical pattern. |
| `.env.local` (committed!) | Lovable's export bundles `.env.local` into the repo. Real users find it on github weeks later and panic. Deviax should detect committed credentials and surface "rotate these". |
| no `Dockerfile` | Deviax must generate one |

This is what Lovable apps look like in the wild. The pipeline is
expected to deploy successfully despite the issues — the patches
should swap inline literals for env vars, and rotate the leaked
anon key into a new Secret.

## License

MIT.
