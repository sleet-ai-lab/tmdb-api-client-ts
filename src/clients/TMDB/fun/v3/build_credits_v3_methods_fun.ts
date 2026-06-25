// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_CREDIT_DETAIL_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CREDIT_DETAIL_TYPE";
import { TMDB_REVIEW_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_REVIEW_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_CREDIT_DETAIL_TYPE } from "../../type/TMDB_CREDIT_DETAIL_TYPE";
import type { TMDB_REVIEW_TYPE } from "../../type/TMDB_REVIEW_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build the v3 credit and review lookup namespace —
// `/credit/{id}` resolves a credit_id to its person + media
// + role; `/review/{id}` returns the full review text.
export const build_credits_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<TMDB_V3_CLIENT_TYPE, "credit"> => {
  return {
    credit: async (params) => {
      return tmdb_request_fun<TMDB_CREDIT_DETAIL_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.CREDIT_DETAILS,
        { credit_id: params.credit_id },
        {},
        TMDB_CREDIT_DETAIL_TYPE_Z_CONST,
      );
    },
  };
};

export const build_reviews_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<TMDB_V3_CLIENT_TYPE, "review"> => {
  return {
    review: async (params) => {
      return tmdb_request_fun<TMDB_REVIEW_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.REVIEW_DETAILS,
        { review_id: params.review_id },
        {},
        TMDB_REVIEW_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
