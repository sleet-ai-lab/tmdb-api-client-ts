// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_COLLECTION_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_COLLECTION_TYPE";
import { TMDB_IMAGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_IMAGE_TYPE";
import { TMDB_TRANSLATIONS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_TRANSLATION_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_COLLECTION_TYPE } from "../../type/TMDB_COLLECTION_TYPE";
import type { TMDB_IMAGE_TYPE } from "../../type/TMDB_IMAGE_TYPE";
import type { TMDB_TRANSLATION_TYPE } from "../../type/TMDB_TRANSLATION_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local response-shape schemas for the collection endpoints.
// =============================================================================

const Z_COLLECTION_IMAGES_RESPONSE = z.object({
  id: z.number(),
  backdrops: TMDB_IMAGES_TYPE_Z_CONST,
  posters: TMDB_IMAGES_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  backdrops: TMDB_IMAGE_TYPE[];
  posters: TMDB_IMAGE_TYPE[];
}>;

const Z_COLLECTION_TRANSLATIONS_RESPONSE = z.object({
  id: z.number(),
  translations: TMDB_TRANSLATIONS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  translations: TMDB_TRANSLATION_TYPE[];
}>;

// =============================================================================

// Build the v3 collection namespace — `/collection/{id}` and
// its sub-resource endpoints. A collection is a grouping of
// related movies (e.g. "The Matrix Collection").
export const build_collections_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "collection_details" | "collection_images" | "collection_translations"
> => {
  return {
    collection_details: async (params) => {
      return tmdb_request_fun<TMDB_COLLECTION_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.COLLECTION_DETAILS,
        { collection_id: params.collection_id },
        { query: { language: params.language } },
        TMDB_COLLECTION_TYPE_Z_CONST,
      );
    },
    collection_images: async (params) => {
      return tmdb_request_fun<{
        id: number;
        backdrops: TMDB_IMAGE_TYPE[];
        posters: TMDB_IMAGE_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.COLLECTION_IMAGES,
        { collection_id: params.collection_id },
        {
          query: {
            language: params.language,
            include_image_language: params.include_image_language,
          },
        },
        Z_COLLECTION_IMAGES_RESPONSE,
      );
    },
    collection_translations: async (params) => {
      return tmdb_request_fun<{
        id: number;
        translations: TMDB_TRANSLATION_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.COLLECTION_TRANSLATIONS,
        { collection_id: params.collection_id },
        { query: { language: params.language } },
        Z_COLLECTION_TRANSLATIONS_RESPONSE,
      );
    },
  };
};

// =============================================================================
