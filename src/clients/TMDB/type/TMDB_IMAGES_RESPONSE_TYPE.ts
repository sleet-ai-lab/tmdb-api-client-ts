// =============================================================================

// A single image-bearing record on a TMDB "images" endpoint
// (`/movie/{id}/images`, `/tv/{id}/images`,
// `/person/{id}/images`, `/tv/{id}/season/{n}/images`, etc.).
// The wrapper is the per-kind top-level field name —
// `posters`, `backdrops`, `logos`, `profiles`, `stills` — and
// the values are all `TMDB_IMAGE_TYPE[]`.
//
// Re-exported here for convenience so per-resource image
// responses can be type-hinted without importing the
// underlying image type.
export type { TMDB_IMAGE_TYPE } from "./TMDB_IMAGE_TYPE";

// =============================================================================
