// =============================================================================

import { z } from "zod";
import type { TMDB_IMAGE_TYPE } from "../type/TMDB_IMAGE_TYPE";

// =============================================================================

// Zod schema for `TMDB_IMAGE_TYPE`. The shape of a single
// image on any TMDB image-bearing endpoint
// (`/movie/{id}/images`, `/person/{id}/images`, etc.).
export const TMDB_IMAGE_TYPE_Z_CONST = z.object({
  aspect_ratio: z.number(),
  height: z.number(),
  iso_639_1: z.string().nullable().optional(),
  file_path: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
  width: z.number(),
}) satisfies z.ZodType<TMDB_IMAGE_TYPE>;

/** Array form of `TMDB_IMAGE_TYPE_Z_CONST`. */
export const TMDB_IMAGES_TYPE_Z_CONST = z.array(TMDB_IMAGE_TYPE_Z_CONST);

// =============================================================================
