// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_GENRES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_GENRE_TYPE";
import { TMDB_KEYWORD_DETAIL_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_KEYWORD_DETAIL_TYPE";
import { TMDB_MOVIE_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_GENRE_TYPE } from "../../type/TMDB_GENRE_TYPE";
import type { TMDB_KEYWORD_DETAIL_TYPE } from "../../type/TMDB_KEYWORD_DETAIL_TYPE";
import type { TMDB_MOVIE_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local response-shape schemas for the genre / keyword
// endpoints.
// =============================================================================

const Z_GENRE_LIST_RESPONSE = z.object({
  genres: TMDB_GENRES_TYPE_Z_CONST,
}) satisfies z.ZodType<{ genres: TMDB_GENRE_TYPE[] }>;

// =============================================================================

// Build the v3 keyword + genre namespace — keyword and
// genre lookups. Genres return the per-kind list (movie /
// tv). Keywords return the per-keyword detail or the
// paginated movies list for a keyword.
export const build_keywords_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<TMDB_V3_CLIENT_TYPE, "keyword_details" | "keyword_movies"> => {
  return {
    keyword_details: async (params) => {
      return tmdb_request_fun<TMDB_KEYWORD_DETAIL_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.KEYWORD_DETAILS,
        { keyword_id: params.keyword_id },
        {},
        TMDB_KEYWORD_DETAIL_TYPE_Z_CONST,
      );
    },
    keyword_movies: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.KEYWORD_MOVIES,
        { keyword_id: params.keyword_id },
        {
          query: {
            language: params.language,
            page: params.page,
            include_adult: params.include_adult,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
  };
};

// =============================================================================

// Build the v3 genre namespace — `/genre/movie/list` and
// `/genre/tv/list`. Both return `{ genres: [...] }`.
export const build_genres_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<TMDB_V3_CLIENT_TYPE, "genre_movie_list" | "genre_tv_list"> => {
  return {
    genre_movie_list: async (params) => {
      return tmdb_request_fun<{ genres: TMDB_GENRE_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.GENRE_MOVIE_LIST,
        {},
        { query: { language: params.language } },
        Z_GENRE_LIST_RESPONSE,
      );
    },
    genre_tv_list: async (params) => {
      return tmdb_request_fun<{ genres: TMDB_GENRE_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.GENRE_TV_LIST,
        {},
        { query: { language: params.language } },
        Z_GENRE_LIST_RESPONSE,
      );
    },
  };
};

// =============================================================================
