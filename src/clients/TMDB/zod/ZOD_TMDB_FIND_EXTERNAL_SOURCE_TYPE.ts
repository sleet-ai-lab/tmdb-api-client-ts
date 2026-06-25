// =============================================================================

import { z } from "zod";
import type { TMDB_FIND_EXTERNAL_SOURCE_TYPE } from "../type/TMDB_FIND_EXTERNAL_SOURCE_TYPE";

// =============================================================================

// Zod schema for `TMDB_FIND_EXTERNAL_SOURCE_TYPE`. String
// literal union of the external-id source values accepted by
// `GET /find/{external_id}?external_source=...`.
export const TMDB_FIND_EXTERNAL_SOURCE_TYPE_Z_CONST = z.union([
  z.literal("imdb_id"),
  z.literal("tvdb_id"),
  z.literal("freebase_mid"),
  z.literal("freebase_id"),
  z.literal("wikidata_id"),
  z.literal("facebook_id"),
  z.literal("instagram_id"),
  z.literal("tiktok_id"),
  z.literal("twitter_id"),
  z.literal("youtube_id"),
]) satisfies z.ZodType<TMDB_FIND_EXTERNAL_SOURCE_TYPE>;

// =============================================================================
