// =============================================================================

import { z } from "zod";
import { TMDB_PERSON_CREDITS_CASTS_TYPE_Z_CONST } from "./ZOD_TMDB_PERSON_CREDITS_CAST_TYPE";
import { TMDB_PERSON_CREDITS_CREWS_TYPE_Z_CONST } from "./ZOD_TMDB_PERSON_CREDITS_CREW_TYPE";
import type { TMDB_PERSON_MOVIE_CREDITS_TYPE } from "../type/TMDB_PERSON_MOVIE_CREDITS_TYPE";

// =============================================================================

// Zod schema for `TMDB_PERSON_MOVIE_CREDITS_TYPE`. The envelope
// returned by `/person/{id}/movie_credits`.
export const TMDB_PERSON_MOVIE_CREDITS_TYPE_Z_CONST = z.object({
  id: z.number(),
  cast: TMDB_PERSON_CREDITS_CASTS_TYPE_Z_CONST,
  crew: TMDB_PERSON_CREDITS_CREWS_TYPE_Z_CONST,
}) satisfies z.ZodType<TMDB_PERSON_MOVIE_CREDITS_TYPE>;

// =============================================================================
