// =============================================================================

import { z } from "zod";
import type { TMDB_V4_REQUEST_TOKEN_TYPE } from "../type/TMDB_V4_REQUEST_TOKEN_TYPE";

// =============================================================================

// Zod schema for `TMDB_V4_REQUEST_TOKEN_TYPE`. The
// `POST /v4/auth/request_token` response.
export const TMDB_V4_REQUEST_TOKEN_TYPE_Z_CONST = z.object({
  success: z.boolean(),
  status_code: z.number(),
  status_message: z.string(),
  request_token: z.string(),
}) satisfies z.ZodType<TMDB_V4_REQUEST_TOKEN_TYPE>;

// =============================================================================
