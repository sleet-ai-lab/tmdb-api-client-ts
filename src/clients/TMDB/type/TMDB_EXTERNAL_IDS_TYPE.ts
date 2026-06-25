// =============================================================================

// A single external-id entry on the `external_ids` payloads
// (`/movie/{id}/external_ids`, `/tv/{id}/external_ids`, etc.).
// TMDB returns a flat object of id-by-source — `imdb_id`,
// `wikidata_id`, `facebook_id`, `instagram_id`, `twitter_id`,
// `tiktok_id`, `youtube_id` for people, plus `tvdb_id`,
// `freebase_mid`, `freebase_id` (legacy) for TV / movies.
//
// `id` is intentionally not a single field — it's a bag of
// optional `*_id` fields keyed by source. We don't want callers
// to have to narrow unions; they read `external_ids.imdb_id` /
// `.tvdb_id` directly.
export type TMDB_EXTERNAL_IDS_TYPE = {
  imdb_id?: string | null;
  wikidata_id?: string | null;
  facebook_id?: string | null;
  instagram_id?: string | null;
  twitter_id?: string | null;
  tiktok_id?: string | null;
  youtube_id?: string | null;
  tvdb_id?: number | null;
  freebase_mid?: string | null;
  freebase_id?: string | null;
};

// =============================================================================
