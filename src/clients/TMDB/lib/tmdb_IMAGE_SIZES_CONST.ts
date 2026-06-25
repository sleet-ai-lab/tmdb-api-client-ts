// =============================================================================

import type { TMDB_IMAGE_KIND_TYPE } from "../type/TMDB_IMAGE_KIND_TYPE";

// =============================================================================

// TMDB image CDN size suffixes, keyed by image kind.
//
// The values match TMDB's `image.tmdb.org/t/p/{size}{path}` URL
// scheme. See https://developer.themoviedb.org/docs/image-basics
// for the full list of supported sizes; we expose only what the
// app actually renders.
export const TMDB_IMAGE_SIZES: { [K in TMDB_IMAGE_KIND_TYPE]: string } = {
  poster: "w500",
  backdrop: "w1280",
};

// =============================================================================
