// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_CERTIFICATION_LIST_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CERTIFICATION_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_CERTIFICATION_LIST_TYPE } from "../../type/TMDB_CERTIFICATION_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build the v3 certification namespace — `/certification/{movie|tv}/list`.
// Each endpoint returns the per-country certification
// catalogue (e.g. "PG-13" / "TV-MA" / etc.).
export const build_certifications_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "certification_movie_list" | "certification_tv_list"
> => {
  return {
    certification_movie_list: async () => {
      return tmdb_request_fun<TMDB_CERTIFICATION_LIST_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.CERTIFICATION_MOVIE_LIST,
        {},
        {},
        TMDB_CERTIFICATION_LIST_TYPE_Z_CONST,
      );
    },
    certification_tv_list: async () => {
      return tmdb_request_fun<TMDB_CERTIFICATION_LIST_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.CERTIFICATION_TV_LIST,
        {},
        {},
        TMDB_CERTIFICATION_LIST_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
