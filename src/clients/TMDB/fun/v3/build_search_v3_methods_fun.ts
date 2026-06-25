// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_COLLECTION_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_COLLECTION_SEARCH_RESULT_TYPE";
import { TMDB_COMPANY_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_COMPANY_SEARCH_RESULT_TYPE";
import { TMDB_KEYWORD_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_KEYWORD_TYPE";
import { TMDB_MOVIE_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_SEARCH_RESULT_TYPE";
import { TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MULTI_SEARCH_RESULT_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_PERSON_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_PERSON_SEARCH_RESULT_TYPE";
import { TMDB_TV_SEARCH_RESULT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_TV_SEARCH_RESULT_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";
import type { TMDB_COLLECTION_SEARCH_RESULT_TYPE } from "../../type/TMDB_COLLECTION_SEARCH_RESULT_TYPE";
import type { TMDB_COMPANY_SEARCH_RESULT_TYPE } from "../../type/TMDB_COMPANY_SEARCH_RESULT_TYPE";
import type { TMDB_KEYWORD_TYPE } from "../../type/TMDB_KEYWORD_TYPE";
import type { TMDB_MOVIE_SEARCH_RESULT_TYPE } from "../../type/TMDB_MOVIE_SEARCH_RESULT_TYPE";
import type { TMDB_MULTI_SEARCH_RESULT_TYPE } from "../../type/TMDB_MULTI_SEARCH_RESULT_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_PERSON_SEARCH_RESULT_TYPE } from "../../type/TMDB_PERSON_SEARCH_RESULT_TYPE";
import type { TMDB_TV_SEARCH_RESULT_TYPE } from "../../type/TMDB_TV_SEARCH_RESULT_TYPE";

// =============================================================================

// Build the v3 search namespace — every `/search/*` endpoint
// TMDB exposes (movie, tv, person, company, collection,
// keyword, multi).
//
// Returns a structural slice of `TMDB_V3_CLIENT_TYPE` covering
// just the search methods. The client factory spreads it into
// `v3`; the `Pick` return type means TS will flag any new search
// method that gets added to `TMDB_V3_CLIENT_TYPE` but isn't wired
// here (the spread will leave `v3` missing a required key).
export const build_search_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "search_movie"
  | "search_tv"
  | "search_person"
  | "search_company"
  | "search_collection"
  | "search_keyword"
  | "search_multi"
> => {
  return {
    search_movie: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_MOVIE_SEARCH_RESULT_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_MOVIE,
        {},
        {
          query: {
            query: params.query,
            page: params.page,
            year: params.year,
            include_adult: params.include_adult,
            language: params.language,
            region: params.region,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
    search_tv: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_SEARCH_RESULT_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_TV,
        {},
        {
          query: {
            query: params.query,
            page: params.page,
            first_air_date_year: params.first_air_date_year,
            include_adult: params.include_adult,
            language: params.language,
            region: params.region,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
    search_person: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_PERSON_SEARCH_RESULT_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_PERSON,
        {},
        {
          query: {
            query: params.query,
            page: params.page,
            include_adult: params.include_adult,
            language: params.language,
            region: params.region,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_PERSON_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
    search_company: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_COMPANY_SEARCH_RESULT_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_COMPANY,
        {},
        { query: { query: params.query, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_COMPANY_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
    search_collection: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_COLLECTION_SEARCH_RESULT_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_COLLECTION,
        {},
        {
          query: {
            query: params.query,
            page: params.page,
            language: params.language,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_COLLECTION_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
    search_keyword: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_KEYWORD_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_KEYWORD,
        {},
        { query: { query: params.query, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_KEYWORD_TYPE_Z_CONST),
      );
    },
    search_multi: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_MULTI_SEARCH_RESULT_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.SEARCH_MULTI,
        {},
        {
          query: {
            query: params.query,
            page: params.page,
            include_adult: params.include_adult,
            language: params.language,
            region: params.region,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MULTI_SEARCH_RESULT_TYPE_Z_CONST),
      );
    },
  };
};

// =============================================================================
