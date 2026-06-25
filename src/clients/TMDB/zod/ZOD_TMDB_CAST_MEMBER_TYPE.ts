// =============================================================================

import { z } from "zod";
import type { TMDB_CAST_MEMBER_TYPE } from "../type/TMDB_CAST_MEMBER_TYPE";

// =============================================================================

// Zod schema for `TMDB_CAST_MEMBER_TYPE`. Mirrors the wire shape
// returned by TMDB's `/movie/{id}/credits` and
// `/tv/{id}/credits` endpoints. The `satisfies` clause pins the
// schema to the existing TS type so any drift between them
// surfaces at build time.
export const TMDB_CAST_MEMBER_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  gender: z.number().nullable(),
  id: z.number(),
  known_for_department: z.string(),
  name: z.string(),
  original_name: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  cast_id: z.number().optional(),
  character: z.string(),
  credit_id: z.string(),
  order: z.number(),
}) satisfies z.ZodType<TMDB_CAST_MEMBER_TYPE>;

/** Array form of `TMDB_CAST_MEMBER_TYPE_Z_CONST`. */
export const TMDB_CAST_MEMBERS_TYPE_Z_CONST = z.array(
  TMDB_CAST_MEMBER_TYPE_Z_CONST,
);

// =============================================================================
