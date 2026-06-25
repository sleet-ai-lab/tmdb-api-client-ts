// =============================================================================

// Response of `GET /person/{id}`. TMDB's person detail endpoint.
//
// `also_known_as`, `gender`, `homepage`, and `popularity` are
// exposed for future detail-page use but not currently rendered
// — kept on the type for fidelity with TMDB's wire format.
export type TMDB_PERSON_TYPE = {
  /** TMDB person ID. The primary key for this row. */
  id: number;
  /** Display name. */
  name: string;
  /** Other names the person is credited under (transliterations, etc.). */
  also_known_as: string[];
  /** Long-form biography text. May be empty. */
  biography: string;
  /** ISO date string, or null if unknown. */
  birthday: string | null;
  /** ISO date string, or null if the person is still alive. */
  deathday: string | null;
  /** TMDB gender code (0/1/2/3 — see TMDB docs). */
  gender: number;
  /** TMDB "Known For" department (e.g. "Acting", "Directing"). */
  known_for_department: string;
  /** Free-text birthplace. null if unknown. */
  place_of_birth: string | null;
  /** TMDB popularity score. */
  popularity: number;
  /** TMDB profile image path, or null if no headshot. */
  profile_path: string | null;
  /** Optional in TMDB responses. */
  adult?: boolean;
  /** Official homepage URL, or null. */
  homepage: string | null;
  /** IMDb ID, or null if TMDB doesn't have one. */
  imdb_id: string | null;
};

// =============================================================================
