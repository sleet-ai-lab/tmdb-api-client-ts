// =============================================================================

import { z } from "zod";
import type { TMDB_CREW_MEMBER_TYPE } from "../type/TMDB_CREW_MEMBER_TYPE";

// =============================================================================

// Zod schema for `TMDB_CREW_MEMBER_TYPE`. Mirrors the wire shape
// returned by TMDB's `/movie/{id}/credits` and
// `/tv/{id}/credits` endpoints. The `satisfies` clause pins the
// schema to the existing TS type.
export const TMDB_CREW_MEMBER_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  gender: z.number().nullable(),
  id: z.number(),
  known_for_department: z.string(),
  name: z.string(),
  original_name: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  credit_id: z.string(),
  department: z.string(),
  job: z.string(),
}) satisfies z.ZodType<TMDB_CREW_MEMBER_TYPE>;

/** Array form of `TMDB_CREW_MEMBER_TYPE_Z_CONST`. */
export const TMDB_CREW_MEMBERS_TYPE_Z_CONST = z.array(
  TMDB_CREW_MEMBER_TYPE_Z_CONST,
);

// =============================================================================
