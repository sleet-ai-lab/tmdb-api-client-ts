// =============================================================================

import type { TMDB_GENRE_TYPE } from "./TMDB_GENRE_TYPE";
import type { TMDB_PRODUCTION_COMPANY_TYPE } from "./TMDB_PRODUCTION_COMPANY_TYPE";
import type { TMDB_PRODUCTION_COUNTRY_TYPE } from "./TMDB_PRODUCTION_COUNTRY_TYPE";
import type { TMDB_SPOKEN_LANGUAGE_TYPE } from "./TMDB_SPOKEN_LANGUAGE_TYPE";

// =============================================================================

// `belongs_to_collection` payload on `/movie/{id}`.
type TMDB_COLLECTION_TYPE = {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
};

// Full response of `GET /movie/{id}`. This is the canonical
// "everything TMDB knows about a movie" payload and is what
// gets cached verbatim in the backend's SQLite index.
export type TMDB_MOVIE_DETAILS_TYPE = {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: TMDB_COLLECTION_TYPE | null;
  budget: number;
  genres: TMDB_GENRE_TYPE[];
  homepage: string | null;
  id: number;
  imdb_id: string | null;
  /** ISO-3166-1 country codes for the producing country (e.g. ["US"]). */
  origin_country: string[];
  original_language: string;
  original_title: string;
  overview: string | null;
  popularity: number;
  poster_path: string | null;
  production_companies: TMDB_PRODUCTION_COMPANY_TYPE[];
  production_countries: TMDB_PRODUCTION_COUNTRY_TYPE[];
  release_date: string;
  revenue: number;
  runtime: number | null;
  spoken_languages: TMDB_SPOKEN_LANGUAGE_TYPE[];
  status: string;
  tagline: string | null;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

// =============================================================================
