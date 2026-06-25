// =============================================================================

// Response of `GET /v3/list/{list_id}` (and the v4 equivalent).
// A user-created list of movies — the full envelope.
//
// `created_by` echoes the username of the list owner. `items`
// is the list's contents: a `TMDB_MOVIE_SEARCH_RESULT_TYPE`-
// shaped row per entry (NOT a full movie detail — the list
// endpoint returns search-shaped rows, not detail-shaped
// rows). The `item_count` field is the count of items in the
// list at request time.
export type TMDB_LIST_TYPE = {
  id: number;
  name: string;
  description: string;
  created_by: string;
  iso_639_1: string;
  iso_3166_1?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  item_count: number;
  favorite_count: number;
  list_type?: string;
  release_date?: string;
  revenue?: string;
  runtime?: string | null;
  sort_by?: string;
  public?: boolean;
  comments?: unknown[];
  results?: TMDB_LIST_ITEM_TYPE[];
};

export type TMDB_LIST_ITEM_TYPE = {
  id: number;
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

// Response of `GET /v3/list/{list_id}/item_status` — whether a
// given movie is in the list. Boolean flags per media type.
export type TMDB_LIST_ITEM_STATUS_TYPE = {
  id: string;
  item_present: boolean;
};

// =============================================================================
