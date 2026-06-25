// =============================================================================

// A single video entry on a TMDB video-bearing endpoint
// (e.g. `/movie/{id}/videos`, `/tv/{id}/videos`,
// `/tv/{id}/season/{n}/episode/{m}/videos`).
//
// `site` discriminates the source host (YouTube, Vimeo). `type`
// discriminates the video kind (Trailer, Teaser, Behind the
// Scenes, Featurette, Clip, etc.). `official` flags
// first-party uploads. `published_at` is the upload timestamp.
export type TMDB_VIDEO_TYPE = {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
};

// =============================================================================
