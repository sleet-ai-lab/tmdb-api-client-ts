// =============================================================================

// A single release-date entry on
// `/movie/{id}/release_dates`. The `iso_3166_1` field is the
// country code (e.g. "US"); `release_dates[]` is a list of
// per-certification release events for that country, allowing
// TMDB to record distinct theatrical / digital / physical
// release dates for the same country.
export type TMDB_RELEASE_DATE_TYPE = {
  certification: string;
  iso_639_1: string;
  note: string;
  release_date: string;
  type: number;
};

export type TMDB_RELEASE_DATE_GROUP_TYPE = {
  iso_3166_1: string;
  release_dates: TMDB_RELEASE_DATE_TYPE[];
};

// =============================================================================
