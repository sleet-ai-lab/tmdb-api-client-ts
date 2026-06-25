// =============================================================================

import type { TMDB_GENRE_TYPE } from "./TMDB_GENRE_TYPE";
import type { TMDB_PRODUCTION_COMPANY_TYPE } from "./TMDB_PRODUCTION_COMPANY_TYPE";
import type { TMDB_PRODUCTION_COUNTRY_TYPE } from "./TMDB_PRODUCTION_COUNTRY_TYPE";
import type { TMDB_SPOKEN_LANGUAGE_TYPE } from "./TMDB_SPOKEN_LANGUAGE_TYPE";
import type { TMDB_TV_EPISODE_TYPE } from "./TMDB_TV_SEASON_TYPE";
import type { TMDB_TV_NETWORK_TYPE } from "./TMDB_TV_NETWORK_TYPE";

// =============================================================================

// `created_by` entry on `/tv/{id}`.
// Note: `original_name` is NOT on this object — it's only on the
// cast/crew shapes inside credits responses. The created_by shape
// is just `id, credit_id, name, gender, profile_path`.
type TMDB_CREATED_BY_TYPE = {
  id: number;
  credit_id: string;
  name: string;
  gender: number;
  profile_path: string | null;
};

// `seasons[]` summary entry on `/tv/{id}`. The full season
// payload (with episodes[]) comes from `/tv/{id}/season/{n}`.
type TMDB_TV_SEASON_SUMMARY_TYPE = {
  air_date: string | null;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
};

// Full response of `GET /tv/{id}`. The full per-episode metadata
// for each season lives at `/tv/{id}/season/{n}` — the seasons[]
// here is a summary list with counts and dates only.
export type TMDB_TV_DETAILS_TYPE = {
  adult: boolean;
  backdrop_path: string | null;
  created_by: TMDB_CREATED_BY_TYPE[];
  episode_run_time: number[];
  first_air_date: string;
  genres: TMDB_GENRE_TYPE[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string | null;
  last_episode_to_air: TMDB_TV_EPISODE_TYPE | null;
  name: string;
  next_episode_to_air: TMDB_TV_EPISODE_TYPE | null;
  networks: TMDB_TV_NETWORK_TYPE[];
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  production_companies: TMDB_PRODUCTION_COMPANY_TYPE[];
  production_countries: TMDB_PRODUCTION_COUNTRY_TYPE[];
  seasons: TMDB_TV_SEASON_SUMMARY_TYPE[];
  spoken_languages: TMDB_SPOKEN_LANGUAGE_TYPE[];
  status: string;
  tagline: string;
  type: string;
  vote_average: number;
  vote_count: number;
};

// =============================================================================
