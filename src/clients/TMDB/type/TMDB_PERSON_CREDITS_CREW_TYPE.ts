// =============================================================================

// One crew entry inside `GET /person/{id}/movie_credits` or
// `GET /person/{id}/tv_credits`. Same denormalised structure
// as the cast variant but identifies the crew role via
// `department` and `job`.
//
// Movie and TV endpoints use slightly different field names
// for the same concept (e.g. `original_title` vs
// `original_name`, `release_date` vs `first_air_date`). Both
// sets are listed as optional.
//
// The endpoint hit (`/movie_credits` vs `/tv_credits`) is the
// actual discriminator — TMDB does not return a `media_type`
// field on these endpoints, so the caller (which knows which
// endpoint it called) is the one that knows which set of
// title-shaped fields to expect.
export type TMDB_PERSON_CREDITS_CREW_TYPE = {
  /** TMDB ID of the title this crew credit is for. */
  id: number;

  /** Crew department (e.g. "Directing", "Writing", "Camera"). */
  department: string;
  /** Specific job within the department (e.g. "Director"). */
  job: string;
  /** TMDB's stable credit ID. */
  credit_id: string;

  // Movie-shaped fields.
  original_title?: string;
  release_date?: string;
  title?: string;
  video?: boolean;

  // TV-shaped fields.
  original_name?: string;
  first_air_date?: string;
  name?: string;
  episode_count?: number;
  origin_country?: string[];

  // Shared title-shaped fields.
  adult?: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  overview?: string;
  popularity?: number;
  poster_path: string | null;
  vote_average?: number;
  vote_count?: number;
};

// =============================================================================
