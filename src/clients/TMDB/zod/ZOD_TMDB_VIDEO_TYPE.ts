// =============================================================================

import { z } from "zod";
import type { TMDB_VIDEO_TYPE } from "../type/TMDB_VIDEO_TYPE";

// =============================================================================

// Zod schema for `TMDB_VIDEO_TYPE`. The shape of a single
// video on any TMDB video-bearing endpoint
// (`/movie/{id}/videos`, `/tv/{id}/videos`, etc.).
export const TMDB_VIDEO_TYPE_Z_CONST = z.object({
  id: z.string(),
  iso_639_1: z.string(),
  iso_3166_1: z.string(),
  key: z.string(),
  name: z.string(),
  site: z.string(),
  size: z.number(),
  type: z.string(),
  official: z.boolean(),
  published_at: z.string(),
}) satisfies z.ZodType<TMDB_VIDEO_TYPE>;

/** Array form of `TMDB_VIDEO_TYPE_Z_CONST`. */
export const TMDB_VIDEOS_TYPE_Z_CONST = z.array(TMDB_VIDEO_TYPE_Z_CONST);

// =============================================================================
