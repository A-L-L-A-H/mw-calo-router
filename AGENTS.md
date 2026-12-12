# AGENTS.md — mw-calo-router (fork of OmniRoute)

Unified AI proxy/router: one endpoint, many LLM providers, auto-fallback.
Vendored from `cheaper-inference/omniroute`; its contributor guide is the source
of truth here: `origin/release/v3.8.56:AGENTS.md`.

## Three ways to hurt yourself

1. **Killing by pattern.** Never `pkill -f`, or kill a PID found by matching a
   name. Kill only a PID captured at spawn, or the port owner from `ss -H -ltnp`.
2. **The live install.** The SQLite database under `data/` is real runtime state.
   Copy it if you must; never open it read-write.
3. **Baked-in origins.** Never hardcode a base URL or credential. Use the env.

## Hit every surface

- **Entry points** — dashboard, API routes, CLI (`bin/`), Electron.
- **Packages** — `src/` (Next.js 16 app), `open-sse/` (streaming engine),
  `packages/` (`browser-pool`, `ui-kit`), `electron/` (desktop).
- **Database** — never raw SQL in routes; use the `src/lib/db/*` modules.
- **Resilience scopes stay separate** — provider breaker, connection cooldown,
  model lockout. One bad model never disables a whole connection.

## Verifying

- Iterating: `npm run typecheck:core`, `npm run lint`, `npm run test`.
- Never commit secrets; `secret_ref` names only, never plaintext.
- Coverage must not regress below `quality-baseline.json`.

## House rules that override the upstream text

`WARP.md` at the workspace root wins on precedence, safety, truth, and branch
policy. Where the two disagree, `WARP.md` decides.
