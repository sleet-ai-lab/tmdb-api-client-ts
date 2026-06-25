// =============================================================================

// Discriminator for TMDB image kinds. The image CDN serves both
// posters and backdrops; their `poster_path` / `backdrop_path`
// fields on TMDB responses are both passed to `image_url` with
// this discriminator to pick the right size.
export type TMDB_IMAGE_KIND_TYPE = "poster" | "backdrop";

// =============================================================================
