// =============================================================================

import { z } from "zod";
import type {
  TMDB_CHANGE_ENTRY_TYPE,
  TMDB_CHANGE_ITEM_TYPE,
  TMDB_CHANGES_TYPE,
} from "../type/TMDB_CHANGES_TYPE";

// =============================================================================

// Zod schema for `TMDB_CHANGE_ITEM_TYPE`. A single
// change-record event for a single field/value combination.
// `value` and `original_value` are `z.unknown()` because
// TMDB encodes the old and new field values without typing
// them — the field shape varies by which field changed.
const TMDB_CHANGE_ITEM_TYPE_Z_CONST = z.object({
  id: z.string(),
  action: z.string(),
  time: z.string(),
  iso_639_1: z.string(),
  iso_3166_1: z.string(),
  value: z.unknown(),
  original_value: z.unknown(),
}) satisfies z.ZodType<TMDB_CHANGE_ITEM_TYPE>;

// Zod schema for `TMDB_CHANGE_ENTRY_TYPE`. A single
// change-record per-field grouping on a `/changes` payload.
const TMDB_CHANGE_ENTRY_TYPE_Z_CONST = z.object({
  key: z.string(),
  items: z.array(TMDB_CHANGE_ITEM_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_CHANGE_ENTRY_TYPE>;

// Zod schema for `TMDB_CHANGES_TYPE`. The response of
// `/movie/changes`, `/person/changes`, `/tv/changes`, and
// the per-id variants.
export const TMDB_CHANGES_TYPE_Z_CONST = z.object({
  changes: z.array(TMDB_CHANGE_ENTRY_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_CHANGES_TYPE>;

// =============================================================================
