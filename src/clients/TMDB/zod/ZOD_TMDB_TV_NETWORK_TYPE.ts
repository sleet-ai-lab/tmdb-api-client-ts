// =============================================================================

import { z } from "zod";
import type { TMDB_TV_NETWORK_TYPE } from "../type/TMDB_TV_NETWORK_TYPE";

// =============================================================================

// Zod schema for `TMDB_TV_NETWORK_TYPE`. Used by the TV
// details and TV season shapes (both expose a `networks[]`).
export const TMDB_TV_NETWORK_TYPE_Z_CONST = z.object({
  id: z.number(),
  logo_path: z.string().nullable(),
  name: z.string(),
  origin_country: z.string(),
}) satisfies z.ZodType<TMDB_TV_NETWORK_TYPE>;

// =============================================================================
