// =============================================================================

// One cast entry inside `GET /person/{id}/movie_credits` or
// `GET /person/{id}/tv_credits`. TMDB returns a heterogeneous
// shape with both movie and TV fields populated, but only the
// fields relevant to the requested kind are actually filled in.
//
// The endpoint is keyed by person; each entry is one title the
// person appeared in as cast. `id` is the title's tmdbId.
//
// The endpoint hit (`/movie_credits` vs `/tv_credits`) is the
// actual discriminator — TMDB does not return a `media_type`
// field on these endpoints, so the caller (which knows which
// endpoint it called) is the one that knows which set of
// title-shaped fields to expect.
export type TMDB_PERSON_CREDITS_CAST_TYPE = {
  /** TMDB ID of the title this cast credit is for. */
  id: number;

  /** Character the person played. May be empty for some credits. */
  character: string;
  /** TMDB's stable credit ID. */
  credit_id: string;
  /** Billing order; lower = higher billed. May be absent on some shapes. */
  order?: number;

  // Title-shaped fields TMDB denormalises. Either movie- or
  // TV-shaped depending on the endpoint hit. Listed as optional
  // so the same type covers both endpoints.
  original_language?: string;
  episode_count?: number;
  adult?: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  original_title?: string;
  overview?: string;
  popularity?: number;
  poster_path: string | null;
  first_air_date?: string;
  release_date?: string;
  title?: string;
  name?: string;
  vote_average?: number;
  vote_count?: number;
  origin_country?: string[];
};

// =============================================================================
