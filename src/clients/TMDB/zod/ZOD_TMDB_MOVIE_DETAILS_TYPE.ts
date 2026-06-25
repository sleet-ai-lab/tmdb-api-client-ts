// =============================================================================

import { z } from "zod";
import { TMDB_GENRES_TYPE_Z_CONST } from "./ZOD_TMDB_GENRE_TYPE";
import { TMDB_PRODUCTION_COMPANIES_TYPE_Z_CONST } from "./ZOD_TMDB_PRODUCTION_COMPANY_TYPE";
import { TMDB_PRODUCTION_COUNTRIES_TYPE_Z_CONST } from "./ZOD_TMDB_PRODUCTION_COUNTRY_TYPE";
import { TMDB_SPOKEN_LANGUAGES_TYPE_Z_CONST } from "./ZOD_TMDB_SPOKEN_LANGUAGE_TYPE";
import type { TMDB_MOVIE_DETAILS_TYPE } from "../type/TMDB_MOVIE_DETAILS_TYPE";

// =============================================================================

// Zod schema for the `belongs_to_collection` payload on a movie
// detail. Mirrors the inline `TMDB_COLLECTION_TYPE` from
// `TMDB_MOVIE_DETAILS_TYPE`.
const TMDB_COLLECTION_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
});

// Zod schema for `TMDB_MOVIE_DETAILS_TYPE`. The full canonical
// movie-detail payload returned by `GET /movie/{id}`.
export const TMDB_MOVIE_DETAILS_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  belongs_to_collection: TMDB_COLLECTION_TYPE_Z_CONST.nullable(),
  budget: z.number(),
  genres: TMDB_GENRES_TYPE_Z_CONST,
  homepage: z.string().nullable(),
  id: z.number(),
  imdb_id: z.string().nullable(),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_title: z.string(),
  overview: z.string().nullable(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  production_companies: TMDB_PRODUCTION_COMPANIES_TYPE_Z_CONST,
  production_countries: TMDB_PRODUCTION_COUNTRIES_TYPE_Z_CONST,
  release_date: z.string(),
  revenue: z.number(),
  runtime: z.number().nullable(),
  spoken_languages: TMDB_SPOKEN_LANGUAGES_TYPE_Z_CONST,
  status: z.string(),
  tagline: z.string().nullable(),
  title: z.string(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
}) satisfies z.ZodType<TMDB_MOVIE_DETAILS_TYPE>;

// =============================================================================
