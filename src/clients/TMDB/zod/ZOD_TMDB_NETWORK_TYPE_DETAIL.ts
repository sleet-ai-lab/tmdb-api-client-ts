// =============================================================================

import { z } from "zod";
import type {
  TMDB_NETWORK_ALTERNATIVE_NAME_TYPE,
  TMDB_NETWORK_TYPE_DETAIL,
} from "../type/TMDB_NETWORK_TYPE_DETAIL";

// =============================================================================

// Zod schema for `TMDB_NETWORK_TYPE_DETAIL`. The
// `GET /v3/network/{network_id}` response.
export const TMDB_NETWORK_TYPE_DETAIL_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  headquarters: z.string(),
  homepage: z.string(),
  logo_path: z.string().nullable(),
  origin_country: z.string(),
}) satisfies z.ZodType<TMDB_NETWORK_TYPE_DETAIL>;

// Zod schema for `TMDB_NETWORK_ALTERNATIVE_NAME_TYPE`. One
// entry in the array returned by
// `GET /v3/network/{network_id}/alternative_names`.
export const TMDB_NETWORK_ALTERNATIVE_NAME_TYPE_Z_CONST = z.object({
  name: z.string(),
  type: z.string(),
}) satisfies z.ZodType<TMDB_NETWORK_ALTERNATIVE_NAME_TYPE>;

/** Array form of `TMDB_NETWORK_ALTERNATIVE_NAME_TYPE_Z_CONST`. */
export const TMDB_NETWORK_ALTERNATIVE_NAMES_TYPE_Z_CONST = z.array(
  TMDB_NETWORK_ALTERNATIVE_NAME_TYPE_Z_CONST,
);

// =============================================================================
