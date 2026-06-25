// =============================================================================

import { z } from "zod";
import type { TMDB_PERSON_CREDITS_CREW_TYPE } from "../type/TMDB_PERSON_CREDITS_CREW_TYPE";

// =============================================================================

// Zod schema for `TMDB_PERSON_CREDITS_CREW_TYPE`. One crew
// entry inside `GET /person/{id}/movie_credits` or
// `GET /person/{id}/tv_credits`. TMDB does not return a
// `media_type` discriminator on these endpoints — the caller
// knows which endpoint it hit and which set of title-shaped
// fields to expect.
export const TMDB_PERSON_CREDITS_CREW_TYPE_Z_CONST = z.object({
  id: z.number(),
  department: z.string(),
  job: z.string(),
  credit_id: z.string(),
  original_title: z.string().optional(),
  release_date: z.string().optional(),
  title: z.string().optional(),
  video: z.boolean().optional(),
  original_name: z.string().optional(),
  first_air_date: z.string().optional(),
  name: z.string().optional(),
  episode_count: z.number().optional(),
  origin_country: z.array(z.string()).optional(),
  adult: z.boolean().optional(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()).optional(),
  overview: z.string().optional(),
  popularity: z.number().optional(),
  poster_path: z.string().nullable(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
}) satisfies z.ZodType<TMDB_PERSON_CREDITS_CREW_TYPE>;

/** Array form of `TMDB_PERSON_CREDITS_CREW_TYPE_Z_CONST`. */
export const TMDB_PERSON_CREDITS_CREWS_TYPE_Z_CONST = z.array(
  TMDB_PERSON_CREDITS_CREW_TYPE_Z_CONST,
);

// =============================================================================
