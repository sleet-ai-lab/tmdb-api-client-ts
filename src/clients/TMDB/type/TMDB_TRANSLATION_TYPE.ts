// =============================================================================

// A single translation entry on the `translations[]` array
// returned by `/movie/{id}/translations`,
// `/tv/{id}/translations`, `/person/{id}/translations`, etc.
//
// TMDB's translation objects carry only the locale metadata
// (`iso_3166_1` country, `iso_639_1` language, `name` of the
// language, `english_name`); the actual localised values
// (title, overview, biography) live in the parallel
// `data.*` map keyed by field name.
export type TMDB_TRANSLATION_TYPE = {
  iso_3166_1: string;
  iso_639_1: string;
  name: string;
  english_name: string;
  data: {
    title?: string;
    overview?: string;
    homepage?: string;
    biography?: string;
    tagline?: string;
    name?: string;
  };
};

// =============================================================================
