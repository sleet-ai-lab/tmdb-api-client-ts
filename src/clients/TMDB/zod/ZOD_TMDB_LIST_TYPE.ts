// =============================================================================

import { z } from "zod";
import type {
  TMDB_LIST_ITEM_STATUS_TYPE,
  TMDB_LIST_ITEM_TYPE,
  TMDB_LIST_TYPE,
} from "../type/TMDB_LIST_TYPE";

// =============================================================================

// Zod schema for `TMDB_LIST_ITEM_TYPE`. A single movie row
// inside a list's `results[]` array.
const TMDB_LIST_ITEM_TYPE_Z_CONST = z.object({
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
}) satisfies z.ZodType<TMDB_LIST_ITEM_TYPE>;

// Zod schema for `TMDB_LIST_TYPE`. The
// `GET /v3/list/{list_id}` (and v4 equivalent) response — a
// user-created list with its full contents.
export const TMDB_LIST_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  created_by: z.string(),
  iso_639_1: z.string(),
  iso_3166_1: z.string().optional(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable().optional(),
  item_count: z.number(),
  favorite_count: z.number(),
  list_type: z.string().optional(),
  release_date: z.string().optional(),
  revenue: z.string().optional(),
  runtime: z.string().nullable().optional(),
  sort_by: z.string().optional(),
  public: z.boolean().optional(),
  comments: z.array(z.unknown()).optional(),
  results: z.array(TMDB_LIST_ITEM_TYPE_Z_CONST).optional(),
}) satisfies z.ZodType<TMDB_LIST_TYPE>;

// Zod schema for `TMDB_LIST_ITEM_STATUS_TYPE`. The
// `GET /v3/list/{list_id}/item_status` response — whether a
// given movie is in the list.
export const TMDB_LIST_ITEM_STATUS_TYPE_Z_CONST = z.object({
  id: z.string(),
  item_present: z.boolean(),
}) satisfies z.ZodType<TMDB_LIST_ITEM_STATUS_TYPE>;

// =============================================================================
