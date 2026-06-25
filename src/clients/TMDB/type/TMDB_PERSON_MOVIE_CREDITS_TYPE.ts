// =============================================================================

import type { TMDB_PERSON_CREDITS_CAST_TYPE } from "./TMDB_PERSON_CREDITS_CAST_TYPE";
import type { TMDB_PERSON_CREDITS_CREW_TYPE } from "./TMDB_PERSON_CREDITS_CREW_TYPE";

// =============================================================================

// Response of `GET /person/{id}/movie_credits`. Envelope over
// the cast and crew lists for that person, both filtered to
// titles that are movies (TV titles appear in
// `TMDB_PERSON_TV_CREDITS_TYPE`).
//
// `id` is the personId echoed back. Each entry's own `id` is
// a movie tmdbId.
export type TMDB_PERSON_MOVIE_CREDITS_TYPE = {
  id: number;
  cast: TMDB_PERSON_CREDITS_CAST_TYPE[];
  crew: TMDB_PERSON_CREDITS_CREW_TYPE[];
};

// =============================================================================
