// =============================================================================

import type { TMDB_CAST_MEMBER_TYPE } from "./TMDB_CAST_MEMBER_TYPE";
import type { TMDB_CREW_MEMBER_TYPE } from "./TMDB_CREW_MEMBER_TYPE";

// =============================================================================

// Response of `/tv/{id}/credits`. Same cast + crew envelope
// shape as the movie credits response.
export type TMDB_TV_CREDITS_TYPE = {
  id: number;
  cast: TMDB_CAST_MEMBER_TYPE[];
  crew: TMDB_CREW_MEMBER_TYPE[];
};

// =============================================================================
