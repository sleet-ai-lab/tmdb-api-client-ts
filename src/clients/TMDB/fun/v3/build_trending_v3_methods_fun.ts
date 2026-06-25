// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_MOVIE_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import { TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MULTI_SEARCH_RESULT_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_POPULAR_PERSON_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_POPULAR_PERSON_TYPE";
import { TMDB_TV_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_MOVIE_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_MULTI_SEARCH_RESULT_TYPE } from "../../type/TMDB_MULTI_SEARCH_RESULT_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_POPULAR_PERSON_TYPE } from "../../type/TMDB_POPULAR_PERSON_TYPE";
import type { TMDB_TV_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build the v3 trending namespace — every `/trending/*`
// endpoint TMDB exposes. The `time_window` path segment is
// `"day"` or `"week"` (typed via `TMDB_TRENDING_TIME_WINDOW_TYPE`).
export const build_trending_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "trending_all" | "trending_movie" | "trending_person" | "trending_tv"
> => {
  return {
    trending_all: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_MULTI_SEARCH_RESULT_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.TRENDING_ALL,
        { time_window: params.time_window },
        { query: { language: params.language } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
    trending_movie: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TRENDING_MOVIE,
        { time_window: params.time_window },
        { query: { language: params.language } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    trending_person: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_POPULAR_PERSON_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TRENDING_PERSON,
        { time_window: params.time_window },
        { query: { language: params.language } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_POPULAR_PERSON_TYPE_Z_CONST),
      );
    },
    trending_tv: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TRENDING_TV,
        { time_window: params.time_window },
        { query: { language: params.language } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
  };
};

// =============================================================================
