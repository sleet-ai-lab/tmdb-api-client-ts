// =============================================================================

import { z } from "zod";
import type { TMDB_V4_ACCESS_TOKEN_TYPE } from "../type/TMDB_V4_ACCESS_TOKEN_TYPE";

// =============================================================================

// Zod schema for `TMDB_V4_ACCESS_TOKEN_TYPE`. The
// `POST /v4/auth/access_token` response.
export const TMDB_V4_ACCESS_TOKEN_TYPE_Z_CONST = z.object({
  success: z.boolean(),
  account_id: z.string(),
  access_token: z.string(),
}) satisfies z.ZodType<TMDB_V4_ACCESS_TOKEN_TYPE>;

// =============================================================================
