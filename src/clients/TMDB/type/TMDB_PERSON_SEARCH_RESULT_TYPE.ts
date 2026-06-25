// =============================================================================

// One result row in `/search/person` and `/trending/person`.
// Search results are slim — full person records come from
// `/person/{id}`. `known_for` is the list of titles the
// person is best known for (movies or TV, mixed). The
// `known_for_department` is the primary department (e.g.
// "Acting"). `gender`, `adult` are documented as optional on
// some shapes; the search result type is also the row shape
// used by `known_for_department` and `popular` listings.
export type TMDB_PERSON_SEARCH_RESULT_TYPE = {
  id: number;
  name: string;
  original_name: string;
  media_type?: "person";
  adult?: boolean;
  gender?: number | null;
  known_for_department?: string;
  profile_path: string | null;
  popularity: number;
  known_for: TMDB_KNOWN_FOR_ITEM_TYPE[];
};

// Each entry of `known_for[]` on a `/search/person` row. The
// item can be a movie or a TV show — TMDB tags it with
// `media_type`. All other fields are best-effort optional
// because the row may be either shape.
export type TMDB_KNOWN_FOR_ITEM_TYPE = {
  id: number;
  media_type: "movie" | "tv";
  adult?: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  original_language?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  popularity?: number;
  poster_path: string | null;
  release_date?: string;
  first_air_date?: string;
  title?: string;
  name?: string;
  video?: boolean;
  vote_average?: number;
  vote_count?: number;
  origin_country?: string[];
};

// =============================================================================
