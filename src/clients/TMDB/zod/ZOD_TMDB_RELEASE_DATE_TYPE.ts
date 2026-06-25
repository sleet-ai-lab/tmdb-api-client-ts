// =============================================================================

import { z } from "zod";
import type {
  TMDB_RELEASE_DATE_GROUP_TYPE,
  TMDB_RELEASE_DATE_TYPE,
} from "../type/TMDB_RELEASE_DATE_TYPE";

// =============================================================================

// Zod schema for `TMDB_RELEASE_DATE_TYPE`. One release-date
// event (with the local certification) inside a release-date
// group.
const TMDB_RELEASE_DATE_TYPE_Z_CONST = z.object({
  certification: z.string(),
  iso_639_1: z.string(),
  note: z.string(),
  release_date: z.string(),
  type: z.number(),
}) satisfies z.ZodType<TMDB_RELEASE_DATE_TYPE>;

// Zod schema for `TMDB_RELEASE_DATE_GROUP_TYPE`. A single
// country block on `/movie/{id}/release_dates`, holding the
// country code and the per-certification release-date list.
export const TMDB_RELEASE_DATE_GROUP_TYPE_Z_CONST = z.object({
  iso_3166_1: z.string(),
  release_dates: z.array(TMDB_RELEASE_DATE_TYPE_Z_CONST),
}) satisfies z.ZodType<TMDB_RELEASE_DATE_GROUP_TYPE>;

/** Array form of `TMDB_RELEASE_DATE_GROUP_TYPE_Z_CONST`. */
export const TMDB_RELEASE_DATE_GROUPS_TYPE_Z_CONST = z.array(
  TMDB_RELEASE_DATE_GROUP_TYPE_Z_CONST,
);

// =============================================================================
