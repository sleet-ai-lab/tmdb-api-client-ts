// =============================================================================

import type { TMDB_PERSON_CREDITS_CAST_TYPE } from "./TMDB_PERSON_CREDITS_CAST_TYPE";
import type { TMDB_PERSON_CREDITS_CREW_TYPE } from "./TMDB_PERSON_CREDITS_CREW_TYPE";

// =============================================================================

// Response of `GET /person/{id}/tv_credits`. Envelope over the
// cast and crew lists for that person, both filtered to TV
// titles.
//
// `id` is the personId echoed back. Each entry's own `id` is
// a TV tmdbId. Movie titles appear in
// `TMDB_PERSON_MOVIE_CREDITS_TYPE` instead.
export type TMDB_PERSON_TV_CREDITS_TYPE = {
  id: number;
  cast: TMDB_PERSON_CREDITS_CAST_TYPE[];
  crew: TMDB_PERSON_CREDITS_CREW_TYPE[];
};

// =============================================================================
