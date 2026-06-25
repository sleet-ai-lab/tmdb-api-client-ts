// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import {
  TMDB_WATCH_PROVIDER_LIST_TYPE_Z_CONST,
  TMDB_WATCH_PROVIDER_REGIONS_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_WATCH_PROVIDER_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type {
  TMDB_WATCH_PROVIDER_LIST_TYPE,
  TMDB_WATCH_PROVIDER_REGIONS_TYPE,
} from "../../type/TMDB_WATCH_PROVIDER_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build the v3 watch providers namespace — `/watch/providers/{movie|tv}`
// and `/watch/providers/regions`. The per-title providers
// live on `/movie/{id}/watch/providers` and
// `/tv/{id}/watch/providers` (built into the movie and TV
// builders).
export const build_watch_providers_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "watch_providers_movie" | "watch_providers_regions" | "watch_providers_tv"
> => {
  return {
    watch_providers_movie: async (params) => {
      return tmdb_request_fun<TMDB_WATCH_PROVIDER_LIST_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.WATCH_PROVIDERS_MOVIE,
        {},
        {
          query: {
            language: params.language,
            watch_region: params.watch_region,
          },
        },
        TMDB_WATCH_PROVIDER_LIST_TYPE_Z_CONST,
      );
    },
    watch_providers_regions: async ({ language } = {}) => {
      return tmdb_request_fun<TMDB_WATCH_PROVIDER_REGIONS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.WATCH_PROVIDERS_REGIONS,
        {},
        { query: { language } },
        TMDB_WATCH_PROVIDER_REGIONS_TYPE_Z_CONST,
      );
    },
    watch_providers_tv: async (params) => {
      return tmdb_request_fun<TMDB_WATCH_PROVIDER_LIST_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.WATCH_PROVIDERS_TV,
        {},
        {
          query: {
            language: params.language,
            watch_region: params.watch_region,
          },
        },
        TMDB_WATCH_PROVIDER_LIST_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
