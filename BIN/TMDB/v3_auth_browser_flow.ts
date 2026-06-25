#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_auth_browser_flow.ts
// Run:  bun BIN/TMDB/v3_auth_browser_flow.ts
//
// Walks the v3 browser-auth flow once and writes the
// resulting credentials to `.env` in the project root:
//
//   1. GET  /v3/authentication/token/new       → request_token
//   2. user approves at
//      https://www.themoviedb.org/authenticate/{request_token}
//      (paste the approved request_token back here)
//   3. POST /v3/authentication/session/new     → session_id
//   4. user provides their account_id (TMDB does not
//      expose a "get account_id from session_id" call in
//      the v3 API — find it in your account settings URL,
//      e.g. https://www.themoviedb.org/u/<username>).
//
// Writes / updates `TMDB_V3_SESSION_ID` and
// `TMDB_V3_ACCOUNT_ID` in `.env`. Only the v4 read access
// token (`TMDB_ACCESS_TOKEN`) is needed at run time — it's
// used to mint the initial request_token. If you don't have
// one yet, generate it at
// <https://www.themoviedb.org/settings/api>.
//
// For most callers the v4 browser flow is preferred — it
// gives you a write-scope v4 access token AND the v3
// session_id + account_id in one go. Use this v3 flow only
// if you don't need the v4 access token.
// =============================================================================

import { createInterface } from "node:readline/promises";
import { client_tmdb } from "../../src/clients/TMDB/index";

// =============================================================================

const ENV_PATH = ".env";

const update_env_file = async (
  updates: Record<string, string>,
): Promise<void> => {
  const file = Bun.file(ENV_PATH);
  const exists = await file.exists();
  const lines = exists ? (await file.text()).split("\n") : [];
  const updated = new Set<string>();
  const next = lines.map((line) => {
    for (const [key, value] of Object.entries(updates)) {
      if (line.startsWith(`${key}=`)) {
        updated.add(key);
        return `${key}=${value}`;
      }
    }
    return line;
  });
  for (const [key, value] of Object.entries(updates)) {
    if (!updated.has(key)) {
      if (next.length > 0 && next[next.length - 1] !== "") next.push("");
      next.push(`${key}=${value}`);
    }
  }
  await Bun.write(ENV_PATH, next.join("\n"));
};

// =============================================================================

const access_token = Bun.env.TMDB_ACCESS_TOKEN;
if (!access_token) {
  console.error("TMDB_ACCESS_TOKEN is not set. Add it to .env first.");
  process.exit(1);
}

const tmdb = client_tmdb({ accessToken: access_token });

// =============================================================================
// step 1 — mint a request token
// =============================================================================

const { request_token, expires_at } =
  await tmdb.v3.auth_create_request_token();

console.log("\nstep 1 — request token issued");
console.log("  expires at:", expires_at);
console.log("\nstep 2 — approve the token in your browser:");
console.log(`  https://www.themoviedb.org/authenticate/${request_token}`);
console.log("\n  After approving, TMDB will display the approved");
console.log("  request_token. Paste it below.\n");

// =============================================================================
// step 2 — user approves, paste approved request_token back
// =============================================================================

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});
const approved_token = (await rl.question("approved request_token: ")).trim();
if (!approved_token) {
  console.error("\nno request_token provided — aborting");
  process.exit(1);
}

// =============================================================================
// step 3 — exchange approved request_token for a session_id
// =============================================================================

const { session_id } = await tmdb.v3.auth_create_session({
  request_token: approved_token,
});

console.log("\nstep 3 — session_id issued");

// =============================================================================
// step 4 — ask for account_id (TMDB doesn't expose it via the
// session alone in the v3 API). Verifying it via a test call
// would fail because the account_id is required in the URL.
// =============================================================================

const account_id_raw = (
  await rl.question("\nstep 4 — your TMDB account_id (integer): ")
).trim();
rl.close();
const account_id = Number(account_id_raw);
if (!Number.isInteger(account_id) || account_id <= 0) {
  console.error("\ninvalid account_id — aborting");
  process.exit(1);
}

// =============================================================================
// write credentials to .env
// =============================================================================

await update_env_file({
  TMDB_V3_SESSION_ID: session_id,
  TMDB_V3_ACCOUNT_ID: String(account_id),
});

console.log(`\nwrote credentials to ${ENV_PATH}`);
console.log("  TMDB_V3_SESSION_ID=...");
console.log("  TMDB_V3_ACCOUNT_ID=...\n");
console.log("next: build a client with user creds via");
console.log("  client_tmdb({");
console.log("    accessToken: Bun.env.TMDB_ACCESS_TOKEN!,");
console.log("    sessionId: Bun.env.TMDB_V3_SESSION_ID,");
console.log("    accountId: Number(Bun.env.TMDB_V3_ACCOUNT_ID),");
console.log("  })");

// =============================================================================