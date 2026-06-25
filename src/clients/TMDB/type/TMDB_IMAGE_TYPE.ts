// =============================================================================

// A single image entry on a TMDB image-bearing endpoint
// (e.g. `/movie/{id}/images`, `/person/{id}/images`).
//
// `aspect_ratio` and `height`/`width` are returned on stills,
// posters, and backdrops alike — kept as `number` here. `vote_*`
// and `vote_count` are only present on the images endpoints (TMDB
// lets users vote images up / down). The `iso_639_1` field is
// `null` for language-agnostic images.
export type TMDB_IMAGE_TYPE = {
  aspect_ratio: number;
  height: number;
  iso_639_1?: string | null;
  file_path: string;
  vote_average: number;
  vote_count: number;
  width: number;
};

// =============================================================================
