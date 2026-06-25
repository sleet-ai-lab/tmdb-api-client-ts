// =============================================================================

// External-id sources accepted by `GET /find/{external_id}`.
//
// The full set per TMDB docs:
//   - imdb_id (movies / TV / episodes)
//   - tvdb_id (TV)
//   - freebase_mid (legacy; deprecated but still returned)
//   - freebase_id (legacy)
//   - wikidata_id (cross-domain)
//   - facebook_id (people)
//   - instagram_id (people)
//   - tiktok_id (people)
//   - twitter_id (people)
//   - youtube_id (people)
//
// String literal union — TMDB's API takes a single string per
// call, and the discriminator is purely a query param.
export type TMDB_FIND_EXTERNAL_SOURCE_TYPE =
  | "imdb_id"
  | "tvdb_id"
  | "freebase_mid"
  | "freebase_id"
  | "wikidata_id"
  | "facebook_id"
  | "instagram_id"
  | "tiktok_id"
  | "twitter_id"
  | "youtube_id";

// =============================================================================
