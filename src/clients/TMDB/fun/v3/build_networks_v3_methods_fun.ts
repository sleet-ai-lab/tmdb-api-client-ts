// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_IMAGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_IMAGE_TYPE";
import { TMDB_NETWORK_ALTERNATIVE_NAMES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_NETWORK_TYPE_DETAIL";
import { TMDB_NETWORK_TYPE_DETAIL_Z_CONST } from "../../zod/ZOD_TMDB_NETWORK_TYPE_DETAIL";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_IMAGE_TYPE } from "../../type/TMDB_IMAGE_TYPE";
import type {
  TMDB_NETWORK_ALTERNATIVE_NAME_TYPE,
  TMDB_NETWORK_TYPE_DETAIL,
} from "../../type/TMDB_NETWORK_TYPE_DETAIL";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local response-shape schemas for the network endpoints.
// =============================================================================

const Z_NETWORK_ALTERNATIVE_NAMES_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_NETWORK_ALTERNATIVE_NAMES_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  results: TMDB_NETWORK_ALTERNATIVE_NAME_TYPE[];
}>;

const Z_NETWORK_IMAGES_RESPONSE = z.object({
  id: z.number(),
  logos: TMDB_IMAGES_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; logos: TMDB_IMAGE_TYPE[] }>;

// =============================================================================

// Build the v3 network namespace — `/network/{id}` and its
// sub-resource endpoints. A network is a TV broadcast or
// streaming service.
export const build_networks_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "network_details" | "network_alternative_names" | "network_images"
> => {
  return {
    network_details: async (params) => {
      return tmdb_request_fun<TMDB_NETWORK_TYPE_DETAIL>(
        deps,
        TMDB_ENDPOINTS_V3.NETWORK_DETAILS,
        { network_id: params.network_id },
        {},
        TMDB_NETWORK_TYPE_DETAIL_Z_CONST,
      );
    },
    network_alternative_names: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: TMDB_NETWORK_ALTERNATIVE_NAME_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.NETWORK_ALTERNATIVE_NAMES,
        { network_id: params.network_id },
        {},
        Z_NETWORK_ALTERNATIVE_NAMES_RESPONSE,
      );
    },
    network_images: async (params) => {
      return tmdb_request_fun<{ id: number; logos: TMDB_IMAGE_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.NETWORK_IMAGES,
        { network_id: params.network_id },
        {},
        Z_NETWORK_IMAGES_RESPONSE,
      );
    },
  };
};

// =============================================================================
