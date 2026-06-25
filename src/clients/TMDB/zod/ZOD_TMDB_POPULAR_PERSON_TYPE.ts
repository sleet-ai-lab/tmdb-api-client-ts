// =============================================================================

import { z } from "zod";
import type {
  TMDB_POPULAR_PERSON_TYPE,
  TMDB_TAGGED_IMAGE_TYPE,
} from "../type/TMDB_POPULAR_PERSON_TYPE";

// =============================================================================

// Zod schema for `TMDB_POPULAR_PERSON_TYPE`. One entry in
// the popular people list (`/person/popular`).
export const TMDB_POPULAR_PERSON_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  gender: z.number().nullable(),
  known_for_department: z.string().nullable().optional(),
  original_name: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  adult: z.boolean().optional(),
}) satisfies z.ZodType<TMDB_POPULAR_PERSON_TYPE>;

/** Array form of `TMDB_POPULAR_PERSON_TYPE_Z_CONST`. */
export const TMDB_POPULAR_PERSONS_TYPE_Z_CONST = z.array(
  TMDB_POPULAR_PERSON_TYPE_Z_CONST,
);

// Zod schema for `TMDB_TAGGED_IMAGE_TYPE`. One entry in
// `/person/{id}/tagged_images` — image + tagged media.
const TMDB_TAGGED_IMAGE_MEDIA_Z_CONST = z.object({
  id: z.number(),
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
});

export const TMDB_TAGGED_IMAGE_TYPE_Z_CONST = z.object({
  aspect_ratio: z.number(),
  file_path: z.string(),
  height: z.number(),
  id: z.string(),
  iso_639_1: z.string().nullable(),
  vote_average: z.number(),
  vote_count: z.number(),
  width: z.number(),
  image_type: z.string(),
  media_type: z.union([z.literal("movie"), z.literal("tv")]),
  media: TMDB_TAGGED_IMAGE_MEDIA_Z_CONST,
}) satisfies z.ZodType<TMDB_TAGGED_IMAGE_TYPE>;

/** Array form of `TMDB_TAGGED_IMAGE_TYPE_Z_CONST`. */
export const TMDB_TAGGED_IMAGES_TYPE_Z_CONST = z.array(
  TMDB_TAGGED_IMAGE_TYPE_Z_CONST,
);

// =============================================================================
