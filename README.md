# tmdb-api-client

TMDB (The Movie Database) API client — types, schemas, and functions for v3 and v4.

---

### Dev and Build

develop and publish this package

```sh
bun install
bun run typecheck
bun update --latest
bunx prettier . --write
# publish
# bun run build
bun run build
bun publish --dry-run
bunx npm login
bun publish --access public
```

---

this package contains some logic for interacting with a tmdb's api

client_tmdb

- `src/clients/TMDB`
- [DOCS/TMDB_CLIENT.md](./DOCS/TMDB_CLIENT.md)

==================
<br/>
copyright 2026 by sleet.near
