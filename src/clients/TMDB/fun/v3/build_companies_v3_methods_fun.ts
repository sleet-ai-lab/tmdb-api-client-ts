// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import {
  TMDB_COMPANY_ALTERNATIVE_NAMES_TYPE_Z_CONST,
  TMDB_COMPANY_LOGOS_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_COMPANY_DETAILS_TYPES";
import { TMDB_COMPANY_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_COMPANY_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_COMPANY_ALTERNATIVE_NAME_TYPE } from "../../type/TMDB_COMPANY_DETAILS_TYPES";
import type { TMDB_COMPANY_LOGO_TYPE } from "../../type/TMDB_COMPANY_DETAILS_TYPES";
import type { TMDB_COMPANY_TYPE } from "../../type/TMDB_COMPANY_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local response-shape schemas for the company endpoints.
// =============================================================================

const Z_COMPANY_ALTERNATIVE_NAMES_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_COMPANY_ALTERNATIVE_NAMES_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  results: TMDB_COMPANY_ALTERNATIVE_NAME_TYPE[];
}>;

const Z_COMPANY_IMAGES_RESPONSE = z.object({
  id: z.number(),
  logos: TMDB_COMPANY_LOGOS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  logos: TMDB_COMPANY_LOGO_TYPE[];
}>;

// =============================================================================

// Build the v3 company namespace — `/company/{id}` and its
// sub-resource endpoints. A company is a production /
// distribution company.
export const build_companies_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "company_details" | "company_alternative_names" | "company_images"
> => {
  return {
    company_details: async (params) => {
      return tmdb_request_fun<TMDB_COMPANY_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.COMPANY_DETAILS,
        { company_id: params.company_id },
        {},
        TMDB_COMPANY_TYPE_Z_CONST,
      );
    },
    company_alternative_names: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: TMDB_COMPANY_ALTERNATIVE_NAME_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.COMPANY_ALTERNATIVE_NAMES,
        { company_id: params.company_id },
        {},
        Z_COMPANY_ALTERNATIVE_NAMES_RESPONSE,
      );
    },
    company_images: async (params) => {
      return tmdb_request_fun<{ id: number; logos: TMDB_COMPANY_LOGO_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.COMPANY_IMAGES,
        { company_id: params.company_id },
        {},
        Z_COMPANY_IMAGES_RESPONSE,
      );
    },
  };
};

// =============================================================================
