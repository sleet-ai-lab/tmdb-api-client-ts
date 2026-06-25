// =============================================================================

import { z } from "zod";
import type {
  TMDB_REVIEW_AUTHOR_DETAILS_TYPE,
  TMDB_REVIEW_TYPE,
} from "../type/TMDB_REVIEW_TYPE";

// =============================================================================

// Zod schema for `TMDB_REVIEW_AUTHOR_DETAILS_TYPE`. The
// structured metadata block on a review row.
const TMDB_REVIEW_AUTHOR_DETAILS_TYPE_Z_CONST = z.object({
  name: z.string(),
  username: z.string(),
  avatar_path: z.string().nullable(),
  rating: z.number().nullable(),
}) satisfies z.ZodType<TMDB_REVIEW_AUTHOR_DETAILS_TYPE>;

// Zod schema for `TMDB_REVIEW_TYPE`. A single review row
// on `/movie/{id}/reviews` and `/tv/{id}/reviews`.
export const TMDB_REVIEW_TYPE_Z_CONST = z.object({
  id: z.string(),
  author: z.string(),
  author_details: TMDB_REVIEW_AUTHOR_DETAILS_TYPE_Z_CONST,
  content: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  url: z.string(),
}) satisfies z.ZodType<TMDB_REVIEW_TYPE>;

/** Array form of `TMDB_REVIEW_TYPE_Z_CONST`. */
export const TMDB_REVIEWS_TYPE_Z_CONST = z.array(TMDB_REVIEW_TYPE_Z_CONST);

// =============================================================================
