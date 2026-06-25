// =============================================================================

import { z } from "zod";
import type {
  TMDB_AUTH_GUEST_SESSION_TYPE,
  TMDB_AUTH_SESSION_TYPE,
  TMDB_AUTH_TOKEN_TYPE,
} from "../type/TMDB_AUTH_TYPE";

// =============================================================================

// Zod schema for `TMDB_AUTH_TOKEN_TYPE`. The
// `GET /v3/authentication/token/new` response — the first
// step of the v3 user-auth flow.
export const TMDB_AUTH_TOKEN_TYPE_Z_CONST = z.object({
  success: z.boolean(),
  expires_at: z.string(),
  request_token: z.string(),
}) satisfies z.ZodType<TMDB_AUTH_TOKEN_TYPE>;

// Zod schema for `TMDB_AUTH_SESSION_TYPE`. The
// `POST /v3/authentication/session/new` response — the
// third step of the v3 user-auth flow.
export const TMDB_AUTH_SESSION_TYPE_Z_CONST = z.object({
  success: z.boolean(),
  session_id: z.string(),
}) satisfies z.ZodType<TMDB_AUTH_SESSION_TYPE>;

// Zod schema for `TMDB_AUTH_GUEST_SESSION_TYPE`. The
// `GET /v3/authentication/guest_session/new` response.
export const TMDB_AUTH_GUEST_SESSION_TYPE_Z_CONST = z.object({
  success: z.boolean(),
  guest_session_id: z.string(),
  expires_at: z.string(),
}) satisfies z.ZodType<TMDB_AUTH_GUEST_SESSION_TYPE>;

// =============================================================================
