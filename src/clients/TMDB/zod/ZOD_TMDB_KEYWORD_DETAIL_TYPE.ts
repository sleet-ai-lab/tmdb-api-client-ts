// =============================================================================

import { z } from "zod";
import type { TMDB_KEYWORD_DETAIL_TYPE } from "../type/TMDB_KEYWORD_DETAIL_TYPE";

// =============================================================================

// Zod schema for `TMDB_KEYWORD_DETAIL_TYPE`. The
// `GET /v3/keyword/{keyword_id}` response.
export const TMDB_KEYWORD_DETAIL_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
}) satisfies z.ZodType<TMDB_KEYWORD_DETAIL_TYPE>;

// =============================================================================
