// =============================================================================

// A single change record on the `changes` endpoints
// (`/movie/changes`, `/person/changes`, `/tv/changes`, etc.).
// `key` is the field name that changed; `items[]` is the list
// of per-value change events for that field.
export type TMDB_CHANGE_ITEM_TYPE = {
  id: string;
  action: string;
  time: string;
  iso_639_1: string;
  iso_3166_1: string;
  value: unknown;
  original_value: unknown;
};

// A single change-record per-field on a `/changes` payload.
// The `key` names which field changed (e.g. "title",
// "overview"); `items` are the per-value change events.
export type TMDB_CHANGE_ENTRY_TYPE = {
  key: string;
  items: TMDB_CHANGE_ITEM_TYPE[];
};

// Response of `/movie/changes`, `/person/changes`,
// `/tv/changes`, and the per-id variants
// (`/movie/{id}/changes`, etc.). TMDB returns the per-field
// change entries as a flat array on the `changes` field.
export type TMDB_CHANGES_TYPE = {
  changes: TMDB_CHANGE_ENTRY_TYPE[];
};

// =============================================================================
