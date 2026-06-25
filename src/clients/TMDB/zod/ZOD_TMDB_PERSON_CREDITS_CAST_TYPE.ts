// =============================================================================

import { z } from "zod";
import type { TMDB_PERSON_CREDITS_CAST_TYPE } from "../type/TMDB_PERSON_CREDITS_CAST_TYPE";

// =============================================================================

// Zod schema for `TMDB_PERSON_CREDITS_CAST_TYPE`. One cast
// entry inside `GET /person/{id}/movie_credits` or
// `GET /person/{id}/tv_credits`. TMDB does not return a
// `media_type` discriminator on these endpoints — the caller
// knows which endpoint it hit and which set of title-shaped
// fields to expect.
export const TMDB_PERSON_CREDITS_CAST_TYPE_Z_CONST = z.object({
  id: z.number(),
  character: z.string(),
  credit_id: z.string(),
  order: z.number().optional(),
  original_language: z.string().optional(),
  episode_count: z.number().optional(),
  adult: z.boolean().optional(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()).optional(),
  original_title: z.string().optional(),
  overview: z.string().optional(),
  popularity: z.number().optional(),
  poster_path: z.string().nullable(),
  first_air_date: z.string().optional(),
  release_date: z.string().optional(),
  title: z.string().optional(),
  name: z.string().optional(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
  origin_country: z.array(z.string()).optional(),
}) satisfies z.ZodType<TMDB_PERSON_CREDITS_CAST_TYPE>;

/** Array form of `TMDB_PERSON_CREDITS_CAST_TYPE_Z_CONST`. */
export const TMDB_PERSON_CREDITS_CASTS_TYPE_Z_CONST = z.array(
  TMDB_PERSON_CREDITS_CAST_TYPE_Z_CONST,
);

// =============================================================================
