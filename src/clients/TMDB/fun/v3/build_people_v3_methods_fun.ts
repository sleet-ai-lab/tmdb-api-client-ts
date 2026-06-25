// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_CAST_MEMBERS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CAST_MEMBER_TYPE";
import { TMDB_CHANGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CHANGES_TYPE";
import { TMDB_CREW_MEMBERS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CREW_MEMBER_TYPE";
import { TMDB_EXTERNAL_IDS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_EXTERNAL_IDS_TYPE";
import { TMDB_IMAGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_IMAGE_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_PERSON_CREDITS_CASTS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_PERSON_CREDITS_CAST_TYPE";
import { TMDB_PERSON_CREDITS_CREWS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_PERSON_CREDITS_CREW_TYPE";
import {
  TMDB_PERSON_MOVIE_CREDITS_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_PERSON_MOVIE_CREDITS_TYPE";
import { TMDB_PERSON_TV_CREDITS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_PERSON_TV_CREDITS_TYPE";
import { TMDB_PERSON_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_PERSON_TYPE";
import { TMDB_POPULAR_PERSON_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_POPULAR_PERSON_TYPE";
import { TMDB_TAGGED_IMAGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_POPULAR_PERSON_TYPE";
import { TMDB_TRANSLATIONS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_TRANSLATION_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_CAST_MEMBER_TYPE } from "../../type/TMDB_CAST_MEMBER_TYPE";
import type { TMDB_CHANGES_TYPE } from "../../type/TMDB_CHANGES_TYPE";
import type { TMDB_CREW_MEMBER_TYPE } from "../../type/TMDB_CREW_MEMBER_TYPE";
import type { TMDB_EXTERNAL_IDS_TYPE } from "../../type/TMDB_EXTERNAL_IDS_TYPE";
import type { TMDB_IMAGE_TYPE } from "../../type/TMDB_IMAGE_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_PERSON_CREDITS_CAST_TYPE } from "../../type/TMDB_PERSON_CREDITS_CAST_TYPE";
import type { TMDB_PERSON_CREDITS_CREW_TYPE } from "../../type/TMDB_PERSON_CREDITS_CREW_TYPE";
import type { TMDB_PERSON_MOVIE_CREDITS_TYPE } from "../../type/TMDB_PERSON_MOVIE_CREDITS_TYPE";
import type { TMDB_PERSON_TV_CREDITS_TYPE } from "../../type/TMDB_PERSON_TV_CREDITS_TYPE";
import type { TMDB_PERSON_TYPE } from "../../type/TMDB_PERSON_TYPE";
import type { TMDB_POPULAR_PERSON_TYPE } from "../../type/TMDB_POPULAR_PERSON_TYPE";
import type { TMDB_TAGGED_IMAGE_TYPE } from "../../type/TMDB_POPULAR_PERSON_TYPE";
import type { TMDB_TRANSLATION_TYPE } from "../../type/TMDB_TRANSLATION_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local response-shape schemas for person endpoints whose wire
// format is a `{ id, profiles: [...] }` or similar envelope.
// =============================================================================

const Z_PERSON_IMAGES_RESPONSE = z.object({
  id: z.number(),
  profiles: TMDB_IMAGES_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; profiles: TMDB_IMAGE_TYPE[] }>;

const Z_PERSON_TRANSLATIONS_RESPONSE = z.object({
  id: z.number(),
  translations: TMDB_TRANSLATIONS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  translations: TMDB_TRANSLATION_TYPE[];
}>;

const Z_PERSON_COMBINED_CREDITS_RESPONSE = z.object({
  id: z.number(),
  cast: TMDB_PERSON_CREDITS_CASTS_TYPE_Z_CONST,
  crew: TMDB_PERSON_CREDITS_CREWS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  cast: TMDB_PERSON_CREDITS_CAST_TYPE[];
  crew: TMDB_PERSON_CREDITS_CREW_TYPE[];
}>;

const Z_PERSON_TAGGED_IMAGES_RESPONSE = z.object({
  id: z.number(),
  page: z.number(),
  results: TMDB_TAGGED_IMAGES_TYPE_Z_CONST,
  total_pages: z.number(),
  total_results: z.number(),
}) satisfies z.ZodType<{
  id: number;
  page: number;
  results: TMDB_TAGGED_IMAGE_TYPE[];
  total_pages: number;
  total_results: number;
}>;

// =============================================================================

// Build the v3 people namespace — every person-related endpoint
// TMDB exposes. Per-id detail and sub-resource endpoints
// (`person`, `person_movie_credits`, `person_tv_credits`,
// `person_combined_credits`, etc.) live here alongside the
// list-shaped endpoints (`person_popular`, `person_latest`).
//
// The split-credits methods (`person_movie_credits` /
// `person_tv_credits`) are separate endpoints on TMDB rather
// than a single credits payload, so each gets its own method.
// `person_combined_credits` is the merged equivalent.
export const build_people_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "person"
  | "person_changes"
  | "person_combined_credits"
  | "person_external_ids"
  | "person_images"
  | "person_movie_credits"
  | "person_tagged_images"
  | "person_translations"
  | "person_tv_credits"
  | "person_latest"
  | "person_popular"
  | "person_changes_global"
> => {
  return {
    person: async (params) => {
      return tmdb_request_fun<TMDB_PERSON_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_DETAILS,
        { person_id: params.person_id },
        {
          query: {
            language: params.language,
            append_to_response: params.append_to_response,
          },
        },
        TMDB_PERSON_TYPE_Z_CONST,
      );
    },
    person_changes: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_CHANGES_BY_ID,
        { person_id: params.person_id },
        {
          query: {
            start_date: params.start_date,
            end_date: params.end_date,
            page: params.page,
          },
        },
        TMDB_CHANGES_TYPE_Z_CONST,
      );
    },
    person_combined_credits: async (params) => {
      return tmdb_request_fun<{
        id: number;
        cast: TMDB_PERSON_CREDITS_CAST_TYPE[];
        crew: TMDB_PERSON_CREDITS_CREW_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_COMBINED_CREDITS,
        { person_id: params.person_id },
        { query: { language: params.language } },
        Z_PERSON_COMBINED_CREDITS_RESPONSE,
      );
    },
    person_external_ids: async (params) => {
      return tmdb_request_fun<TMDB_EXTERNAL_IDS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_EXTERNAL_IDS,
        { person_id: params.person_id },
        {},
        TMDB_EXTERNAL_IDS_TYPE_Z_CONST,
      );
    },
    person_images: async (params) => {
      return tmdb_request_fun<{ id: number; profiles: TMDB_IMAGE_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_IMAGES,
        { person_id: params.person_id },
        {},
        Z_PERSON_IMAGES_RESPONSE,
      );
    },
    person_movie_credits: async (params) => {
      return tmdb_request_fun<TMDB_PERSON_MOVIE_CREDITS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_MOVIE_CREDITS,
        { person_id: params.person_id },
        { query: { language: params.language } },
        TMDB_PERSON_MOVIE_CREDITS_TYPE_Z_CONST,
      );
    },
    person_tagged_images: async (params) => {
      return tmdb_request_fun<{
        id: number;
        page: number;
        results: TMDB_TAGGED_IMAGE_TYPE[];
        total_pages: number;
        total_results: number;
      }>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_TAGGED_IMAGES,
        { person_id: params.person_id },
        {
          query: {
            page: params.page,
            language: params.language,
          },
        },
        Z_PERSON_TAGGED_IMAGES_RESPONSE,
      );
    },
    person_translations: async (params) => {
      return tmdb_request_fun<{
        id: number;
        translations: TMDB_TRANSLATION_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_TRANSLATIONS,
        { person_id: params.person_id },
        { query: { language: params.language } },
        Z_PERSON_TRANSLATIONS_RESPONSE,
      );
    },
    person_tv_credits: async (params) => {
      return tmdb_request_fun<TMDB_PERSON_TV_CREDITS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_TV_CREDITS,
        { person_id: params.person_id },
        { query: { language: params.language } },
        TMDB_PERSON_TV_CREDITS_TYPE_Z_CONST,
      );
    },
    person_latest: async (params) => {
      return tmdb_request_fun<TMDB_PERSON_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_LATEST,
        {},
        { query: { language: params.language } },
        TMDB_PERSON_TYPE_Z_CONST,
      );
    },
    person_popular: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_POPULAR_PERSON_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_POPULAR,
        {},
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_POPULAR_PERSON_TYPE_Z_CONST),
      );
    },
    person_changes_global: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.PERSON_CHANGES,
        {},
        {
          query: {
            start_date: params.start_date,
            end_date: params.end_date,
            page: params.page,
          },
        },
        TMDB_CHANGES_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
