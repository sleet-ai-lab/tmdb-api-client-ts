// =============================================================================

import { z } from "zod";
import type {
  TMDB_COLLECTION_PART_TYPE,
  TMDB_COLLECTION_TYPE,
} from "../type/TMDB_COLLECTION_TYPE";

// =============================================================================

// Zod schema for `TMDB_COLLECTION_PART_TYPE`. A single
// movie row inside a collection's `parts[]` — search-result
// shaped.
const TMDB_COLLECTION_PART_TYPE_Z_CONST = z.object({
  id: z.number(),
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
  original_language: z.string(),
  original_title: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  release_date: z.string(),
  title: z.string(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
}) satisfies z.ZodType<TMDB_COLLECTION_PART_TYPE>;

// Zod schema for `TMDB_COLLECTION_TYPE`. The
// `GET /v3/collection/{collection_id}` response.
export const TMDB_COLLECTION_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
  parts: z.array(TMDB_COLLECTION_PART_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_COLLECTION_TYPE>;

// =============================================================================
