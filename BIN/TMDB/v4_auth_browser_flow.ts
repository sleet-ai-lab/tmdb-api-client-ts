#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v4_auth_browser_flow.ts
// Run:  bun BIN/TMDB/v4_auth_browser_flow.ts
//
// Walks the v4 browser-auth flow once and writes the
// resulting credentials to `.env` in the project root:
//
//   1. POST /v4/auth/request_token        → request_token
//   2. user approves at
//      https://www.themoviedb.org/authenticate/{request_token}
//      (paste the approved request_token back here)
//   3. POST /v4/auth/access_token        → access_token, account_id
//   4. POST /v4/auth/session             → session_id (v3-compatible)
//
// Writes / updates `TMDB_V4_USER_ACCESS_TOKEN`,
// `TMDB_V3_SESSION_ID`, `TMDB_V3_ACCOUNT_ID` in `.env`. Only
// the v4 read access token (`TMDB_ACCESS_TOKEN`) is needed at
// run time — it's used to mint the initial request_token.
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

const { request_token: initial_token } =
  await tmdb.v4.auth_create_request_token({
    redirect_to: "https://www.themoviedb.org",
  });

console.log("\nstep 1 — request token issued");
console.log("\nstep 2 — approve the token in your browser:");
console.log(`  https://www.themoviedb.org/authenticate/${initial_token}`);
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
rl.close();

if (!approved_token) {
  console.error("\nno request_token provided — aborting");
  process.exit(1);
}

// =============================================================================
// step 3 — exchange approved request_token for a v4 access token
// =============================================================================

const { access_token: user_access_token, account_id } =
  await tmdb.v4.auth_create_access_token({
    request_token: approved_token,
  });

console.log("\nstep 3 — v4 user access token issued");
console.log("  account_id:", account_id);

// =============================================================================
// step 4 — mint a v3-compatible session_id (for v3 writes)
// =============================================================================

const { session_id } = await tmdb.v4.auth_create_session({
  access_token: user_access_token,
});

console.log("step 4 — v3-compatible session_id issued");

// =============================================================================
// write credentials to .env
// =============================================================================

await update_env_file({
  TMDB_V4_USER_ACCESS_TOKEN: user_access_token,
  TMDB_V3_SESSION_ID: session_id,
  TMDB_V3_ACCOUNT_ID: String(account_id),
});

console.log(`\nwrote credentials to ${ENV_PATH}`);
console.log("  TMDB_V4_USER_ACCESS_TOKEN=...");
console.log("  TMDB_V3_SESSION_ID=...");
console.log("  TMDB_V3_ACCOUNT_ID=...\n");
console.log("next: build a client with user creds via");
console.log("  client_tmdb({");
console.log("    accessToken: Bun.env.TMDB_ACCESS_TOKEN!,");
console.log("    userAccessToken: Bun.env.TMDB_V4_USER_ACCESS_TOKEN,");
console.log("    sessionId: Bun.env.TMDB_V3_SESSION_ID,");
console.log("    accountId: Number(Bun.env.TMDB_V3_ACCOUNT_ID),");
console.log("  })");

// =============================================================================
