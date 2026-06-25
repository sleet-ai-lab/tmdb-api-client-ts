// =============================================================================

import { TMDB_IMAGE_BASE_URL } from "../lib/tmdb_BASE_URL_CONST";
import { TMDB_IMAGE_SIZES } from "../lib/tmdb_IMAGE_SIZES_CONST";
import type { TMDB_IMAGE_KIND_TYPE } from "../type/TMDB_IMAGE_KIND_TYPE";

// =============================================================================

// Build a full TMDB image URL from a TMDB `poster_path` /
// `backdrop_path` and a size key.
//
// Not an API call — pure URL composition. TMDB image paths
// look like `/abc.jpg`; we prepend the CDN host and the
// requested size (`w500` for posters, `w1280` for backdrops
// by default — see `TMDB_IMAGE_SIZES`).
//
// The path is passed through verbatim — no encoding, no
// normalisation. TMDB's paths are ASCII and the slashes are
// significant; URL-encoding them would break the URL.
export const tmdb_image_url_fun = (
  path: string,
  kind: TMDB_IMAGE_KIND_TYPE,
): string => {
  return `${TMDB_IMAGE_BASE_URL}/${TMDB_IMAGE_SIZES[kind]}${path}`;
};

// =============================================================================
