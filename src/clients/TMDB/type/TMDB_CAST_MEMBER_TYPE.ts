// =============================================================================

// One cast member in TMDB's `/movie/{id}/credits` and
// `/tv/{id}/credits` responses. The cast list is ordered by
// `order` ascending (lower = higher billed).
//
// The envelope is the same for movie and TV, but the field
// shape is NOT identical: `cast_id` is only present on movie
// credits responses. TMDB omits it on TV credits. We keep one
// shared type rather than separate movie/TV variants, and mark
// `cast_id` optional to absorb the difference.
export type TMDB_CAST_MEMBER_TYPE = {
  adult: boolean;
  gender: number | null;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  cast_id?: number;
  character: string;
  credit_id: string;
  order: number;
};

// =============================================================================
