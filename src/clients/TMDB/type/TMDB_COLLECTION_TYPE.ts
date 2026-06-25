// =============================================================================

// Response of `GET /v3/collection/{collection_id}`. The full
// record for a movie collection (a grouping of related movies,
// e.g. "The Matrix Collection"). `parts[]` is the list of
// movies in the collection — each entry is a slim movie shape
// (TMDB returns search-result-shaped rows here, not full
// movie details).
export type TMDB_COLLECTION_TYPE = {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  parts: TMDB_COLLECTION_PART_TYPE[];
};

// A single movie in a collection's `parts[]`. Slim shape —
// the collection endpoint returns search-result-style rows.
export type TMDB_COLLECTION_PART_TYPE = {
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

// =============================================================================
