// =============================================================================

// One crew member in TMDB's `/movie/{id}/credits` and
// `/tv/{id}/credits` responses.
//
// Shared between movie and TV responses. The full crew is
// returned by TMDB; the app currently only uses a small
// subset (Director / Writer from the top of the credits
// list) for the detail page.
export type TMDB_CREW_MEMBER_TYPE = {
  adult: boolean;
  gender: number | null;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  credit_id: string;
  department: string;
  job: string;
};

// =============================================================================
