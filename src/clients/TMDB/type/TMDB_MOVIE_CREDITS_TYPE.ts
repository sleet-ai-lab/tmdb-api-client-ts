// =============================================================================

import type { TMDB_CAST_MEMBER_TYPE } from "./TMDB_CAST_MEMBER_TYPE";
import type { TMDB_CREW_MEMBER_TYPE } from "./TMDB_CREW_MEMBER_TYPE";

// =============================================================================

// Response of `/movie/{id}/credits`. Cast + crew together in
// one envelope. The top 20 cast (by billing `order`) are
// rendered on the detail page; crew is reserved for future use.
export type TMDB_MOVIE_CREDITS_TYPE = {
  id: number;
  cast: TMDB_CAST_MEMBER_TYPE[];
  crew: TMDB_CREW_MEMBER_TYPE[];
};

// =============================================================================
