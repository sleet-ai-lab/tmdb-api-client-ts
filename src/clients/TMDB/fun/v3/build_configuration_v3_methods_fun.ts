// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import {
  TMDB_CONFIGURATION_COUNTRIES_TYPE_Z_CONST,
  TMDB_CONFIGURATION_JOBS_TYPE_Z_CONST,
  TMDB_CONFIGURATION_LANGUAGES_TYPE_Z_CONST,
  TMDB_CONFIGURATION_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_CONFIGURATION_TYPE";
import {
  TMDB_CONFIGURATION_PRIMARY_TRANSLATIONS_TYPE_Z_CONST,
  TMDB_CONFIGURATION_TIMEZONES_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_CONFIGURATION_LIST_TYPES";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_CONFIGURATION_TYPE } from "../../type/TMDB_CONFIGURATION_TYPE";
import type {
  TMDB_CONFIGURATION_COUNTRY_TYPE,
  TMDB_CONFIGURATION_JOB_TYPE,
  TMDB_CONFIGURATION_LANGUAGE_TYPE,
} from "../../type/TMDB_CONFIGURATION_TYPE";
import type { TMDB_CONFIGURATION_TIMEZONE_TYPE } from "../../type/TMDB_CONFIGURATION_LIST_TYPES";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build the v3 configuration namespace — `/configuration` and
// the per-section sub-endpoints. The top-level endpoint
// returns the image configuration plus the change-request
// key catalogue; the per-section endpoints return the
// static reference data (countries, languages, jobs, timezones,
// primary translations).
export const build_configuration_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "configuration"
  | "configuration_countries"
  | "configuration_jobs"
  | "configuration_languages"
  | "configuration_primary_translations"
  | "configuration_timezones"
> => {
  return {
    configuration: async () => {
      return tmdb_request_fun<TMDB_CONFIGURATION_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.CONFIGURATION,
        {},
        {},
        TMDB_CONFIGURATION_TYPE_Z_CONST,
      );
    },
    configuration_countries: async ({ language } = {}) => {
      return tmdb_request_fun<TMDB_CONFIGURATION_COUNTRY_TYPE[]>(
        deps,
        TMDB_ENDPOINTS_V3.CONFIGURATION_COUNTRIES,
        {},
        { query: { language } },
        TMDB_CONFIGURATION_COUNTRIES_TYPE_Z_CONST,
      );
    },
    configuration_jobs: async ({ language } = {}) => {
      return tmdb_request_fun<TMDB_CONFIGURATION_JOB_TYPE[]>(
        deps,
        TMDB_ENDPOINTS_V3.CONFIGURATION_JOBS,
        {},
        { query: { language } },
        TMDB_CONFIGURATION_JOBS_TYPE_Z_CONST,
      );
    },
    configuration_languages: async ({ language } = {}) => {
      return tmdb_request_fun<TMDB_CONFIGURATION_LANGUAGE_TYPE[]>(
        deps,
        TMDB_ENDPOINTS_V3.CONFIGURATION_LANGUAGES,
        {},
        { query: { language } },
        TMDB_CONFIGURATION_LANGUAGES_TYPE_Z_CONST,
      );
    },
    configuration_primary_translations: async () => {
      return tmdb_request_fun<string[]>(
        deps,
        TMDB_ENDPOINTS_V3.CONFIGURATION_PRIMARY_TRANSLATIONS,
        {},
        {},
        TMDB_CONFIGURATION_PRIMARY_TRANSLATIONS_TYPE_Z_CONST,
      );
    },
    configuration_timezones: async () => {
      return tmdb_request_fun<TMDB_CONFIGURATION_TIMEZONE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.CONFIGURATION_TIMEZONES,
        {},
        {},
        TMDB_CONFIGURATION_TIMEZONES_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
