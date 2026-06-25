// =============================================================================

import type { TMDB_KNOWN_FOR_ITEM_TYPE } from "./TMDB_PERSON_SEARCH_RESULT_TYPE";

// =============================================================================

// One result row in `/search/multi`. A multi-search row can be
// a movie, TV show, or person — discriminated by `media_type`.
// The shape is a superset of the per-kind search results; kind-
// specific fields are kept optional so a single type covers all
// three row shapes.
//
// `media_type` is the only field guaranteed to be present on
// every row. The kind-specific row type is then selected by
// narrowing on `media_type`.
export type TMDB_MULTI_SEARCH_RESULT_TYPE = {
  id: number;
  media_type: "movie" | "tv" | "person";
  // Movie-shaped fields (populated when `media_type === "movie"`).
  adult?: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  original_language?: string;
  original_title?: string;
  overview?: string;
  popularity?: number;
  poster_path: string | null;
  release_date?: string;
  title?: string;
  video?: boolean;
  vote_average?: number;
  vote_count?: number;
  // TV-shaped fields (populated when `media_type === "tv"`).
  first_air_date?: string;
  name?: string;
  origin_country?: string[];
  original_name?: string;
  // Person-shaped fields (populated when `media_type === "person"`).
  gender?: number | null;
  known_for?: TMDB_KNOWN_FOR_ITEM_TYPE[];
  known_for_department?: string;
  original_name_person?: string;
  profile_path?: string | null;
};

// =============================================================================
