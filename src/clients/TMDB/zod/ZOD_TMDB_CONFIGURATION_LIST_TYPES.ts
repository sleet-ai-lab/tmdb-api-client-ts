// =============================================================================

import { z } from "zod";
import type {
  TMDB_CONFIGURATION_PRIMARY_TRANSLATION_TYPE,
  TMDB_CONFIGURATION_TIMEZONE_TYPE,
} from "../type/TMDB_CONFIGURATION_LIST_TYPES";

// =============================================================================

// Zod schema for the flat string list returned by
// `GET /v3/configuration/primary_translations`.
export const TMDB_CONFIGURATION_PRIMARY_TRANSLATIONS_TYPE_Z_CONST = z.array(
  z.string(),
) satisfies z.ZodType<TMDB_CONFIGURATION_PRIMARY_TRANSLATION_TYPE>;

// Zod schema for the array-of-objects response of
// `GET /v3/configuration/timezones`.
export const TMDB_CONFIGURATION_TIMEZONES_TYPE_Z_CONST = z.array(
  z.object({
    iso_3166_1: z.string(),
    zones: z.array(z.string()),
  }),
) satisfies z.ZodType<TMDB_CONFIGURATION_TIMEZONE_TYPE>;

// =============================================================================
