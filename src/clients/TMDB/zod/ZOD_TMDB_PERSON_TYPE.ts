// =============================================================================

import { z } from "zod";
import type { TMDB_PERSON_TYPE } from "../type/TMDB_PERSON_TYPE";

// =============================================================================

// Zod schema for `TMDB_PERSON_TYPE`. The `GET /person/{id}`
// response. `adult` is optional on the wire (TMDB may omit it
// on some entries) — mirror that here.
export const TMDB_PERSON_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  also_known_as: z.array(z.string()),
  biography: z.string(),
  birthday: z.string().nullable(),
  deathday: z.string().nullable(),
  gender: z.number(),
  known_for_department: z.string(),
  place_of_birth: z.string().nullable(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  adult: z.boolean().optional(),
  homepage: z.string().nullable(),
  imdb_id: z.string().nullable(),
}) satisfies z.ZodType<TMDB_PERSON_TYPE>;

// =============================================================================
