// =============================================================================

import { z } from "zod";
import type { TMDB_V4_ACCOUNT_TYPE } from "../type/TMDB_V4_ACCOUNT_TYPE";

// =============================================================================

// Zod schema for `TMDB_V4_ACCOUNT_TYPE`. The
// `GET /v4/account/{account_id}` response.
export const TMDB_V4_ACCOUNT_TYPE_Z_CONST = z.object({
  id: z.number(),
  username: z.string(),
  name: z.string(),
  include_adult: z.boolean(),
  iso_639_1: z.string().nullable(),
  iso_3166_1: z.string().nullable(),
  avatar: z.object({
    gravatar: z.object({ hash: z.string().nullable() }),
    tmdb: z.object({ avatar_path: z.string().nullable() }),
  }),
}) satisfies z.ZodType<TMDB_V4_ACCOUNT_TYPE>;

// =============================================================================
