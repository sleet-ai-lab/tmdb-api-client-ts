// =============================================================================

import { z } from "zod";
import type { TMDB_V4_SESSION_TYPE } from "../type/TMDB_V4_SESSION_TYPE";

// =============================================================================

// Zod schema for `TMDB_V4_SESSION_TYPE`. The
// `POST /v4/auth/session` response.
export const TMDB_V4_SESSION_TYPE_Z_CONST = z.object({
  success: z.boolean(),
  session_id: z.string(),
  account_id: z.string().optional(),
}) satisfies z.ZodType<TMDB_V4_SESSION_TYPE>;

// =============================================================================
