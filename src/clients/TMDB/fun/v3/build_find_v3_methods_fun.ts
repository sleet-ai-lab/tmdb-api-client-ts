// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_FIND_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_FIND_RESULT_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";
import type { TMDB_FIND_RESULT_TYPE } from "../../type/TMDB_FIND_RESULT_TYPE";

// =============================================================================

// Build the v3 find namespace (`find`).
//
// `find` resolves an external id (IMDb, TVDB, Wikidata, etc.)
// to a TMDB record across movies / tv / people / episodes in a
// single call. Kept in its own builder (rather than folded into
// search) because it's a distinct resource shape — it consumes
// an external identifier and returns a union, not a paginated
// result set.
//
// The `external_source` param is a `TMDB_FIND_EXTERNAL_SOURCE_TYPE`
// string literal union — TMDB accepts one of ten possible
// source discriminators per call.
export const build_find_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<TMDB_V3_CLIENT_TYPE, "find"> => {
  return {
    find: async (params) => {
      return tmdb_request_fun<TMDB_FIND_RESULT_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.FIND,
        { external_id: params.external_id },
        {
          query: {
            external_source: params.external_source,
            language: params.language,
          },
        },
        TMDB_FIND_RESULT_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
