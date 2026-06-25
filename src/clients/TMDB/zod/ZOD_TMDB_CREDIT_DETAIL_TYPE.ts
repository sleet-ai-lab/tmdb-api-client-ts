// =============================================================================

import { z } from "zod";
import type {
  TMDB_CREDIT_DETAIL_TYPE,
  TMDB_CREDIT_MEDIA_TYPE,
  TMDB_CREDIT_PERSON_TYPE,
} from "../type/TMDB_CREDIT_DETAIL_TYPE";

// =============================================================================

// Zod schema for `TMDB_CREDIT_PERSON_TYPE`. The person block
// on a credit record.
const TMDB_CREDIT_PERSON_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  gender: z.number().nullable(),
  known_for_department: z.string(),
  original_name: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
}) satisfies z.ZodType<TMDB_CREDIT_PERSON_TYPE>;

// Zod schema for `TMDB_CREDIT_MEDIA_TYPE`. The title block
// on a credit record. `media_type` is the only required
// kind-specific field; all other fields are best-effort
// optional.
const TMDB_CREDIT_MEDIA_TYPE_Z_CONST = z.object({
  id: z.number(),
  media_type: z.union([z.literal("movie"), z.literal("tv")]),
  adult: z.boolean().optional(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()).optional(),
  original_language: z.string().optional(),
  original_title: z.string().optional(),
  original_name: z.string().optional(),
  overview: z.string().optional(),
  popularity: z.number().optional(),
  poster_path: z.string().nullable(),
  release_date: z.string().optional(),
  first_air_date: z.string().optional(),
  title: z.string().optional(),
  name: z.string().optional(),
  video: z.boolean().optional(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
  origin_country: z.array(z.string()).optional(),
  character: z.string().optional(),
  job: z.string().optional(),
  department: z.string().optional(),
}) satisfies z.ZodType<TMDB_CREDIT_MEDIA_TYPE>;

// Zod schema for `TMDB_CREDIT_DETAIL_TYPE`. The
// `GET /v3/credit/{credit_id}` response.
export const TMDB_CREDIT_DETAIL_TYPE_Z_CONST = z.object({
  credit_id: z.string(),
  credit_type: z.union([z.literal("cast"), z.literal("crew")]),
  media: TMDB_CREDIT_MEDIA_TYPE_Z_CONST,
  person: TMDB_CREDIT_PERSON_TYPE_Z_CONST,
}) satisfies z.ZodType<TMDB_CREDIT_DETAIL_TYPE>;

// =============================================================================
