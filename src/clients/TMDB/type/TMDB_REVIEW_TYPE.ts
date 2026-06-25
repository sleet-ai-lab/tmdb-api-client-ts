// =============================================================================

// A single review entry on `/movie/{id}/reviews` and
// `/tv/{id}/reviews`. `author` carries the reviewer display
// name; `author_details` carries the structured metadata
// (username, rating, avatar path). `content` is the review
// body text and `url` is the canonical review URL on TMDB.
export type TMDB_REVIEW_AUTHOR_DETAILS_TYPE = {
  name: string;
  username: string;
  avatar_path: string | null;
  rating: number | null;
};

export type TMDB_REVIEW_TYPE = {
  id: string;
  author: string;
  author_details: TMDB_REVIEW_AUTHOR_DETAILS_TYPE;
  content: string;
  created_at: string;
  updated_at: string;
  url: string;
};

// =============================================================================
