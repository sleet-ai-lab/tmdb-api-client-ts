// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_ACCOUNT_LIST_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_ACCOUNT_TYPE";
import { TMDB_ALTERNATIVE_TITLES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_ALTERNATIVE_TITLE_TYPE";
import { TMDB_CHANGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CHANGES_TYPE";
import { TMDB_EXTERNAL_IDS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_EXTERNAL_IDS_TYPE";
import { TMDB_IMAGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_IMAGE_TYPE";
import { TMDB_KEYWORDS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_KEYWORD_TYPE";
import { TMDB_MOVIE_CREDITS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_CREDITS_TYPE";
import {
  TMDB_MOVIE_DATE_PAGINATED_TYPE_Z_CONST,
  TMDB_MOVIE_LISTING_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import { TMDB_MOVIE_DETAILS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_DETAILS_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_RELEASE_DATE_GROUPS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_RELEASE_DATE_TYPE";
import { TMDB_REVIEW_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_REVIEW_TYPE";
import { TMDB_STATUS_RESPONSE_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_STATUS_RESPONSE_TYPE";
import { TMDB_TRANSLATIONS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_TRANSLATION_TYPE";
import { TMDB_VIDEOS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_VIDEO_TYPE";
import { TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_WATCH_PROVIDER_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_ACCOUNT_LIST_TYPE } from "../../type/TMDB_ACCOUNT_TYPE";
import type { TMDB_ALTERNATIVE_TITLE_TYPE } from "../../type/TMDB_ALTERNATIVE_TITLE_TYPE";
import type { TMDB_BODY_TYPE } from "../../type/TMDB_REQUEST_OPTS_TYPE";
import type { TMDB_CHANGES_TYPE } from "../../type/TMDB_CHANGES_TYPE";
import type { TMDB_EXTERNAL_IDS_TYPE } from "../../type/TMDB_EXTERNAL_IDS_TYPE";
import type { TMDB_IMAGE_TYPE } from "../../type/TMDB_IMAGE_TYPE";
import type { TMDB_KEYWORD_TYPE } from "../../type/TMDB_KEYWORD_TYPE";
import type {
  TMDB_MOVIE_DATE_PAGINATED_TYPE,
  TMDB_MOVIE_LISTING_TYPE,
} from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_MOVIE_CREDITS_TYPE } from "../../type/TMDB_MOVIE_CREDITS_TYPE";
import type { TMDB_MOVIE_DETAILS_TYPE } from "../../type/TMDB_MOVIE_DETAILS_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_RELEASE_DATE_GROUP_TYPE } from "../../type/TMDB_RELEASE_DATE_TYPE";
import type { TMDB_REVIEW_TYPE } from "../../type/TMDB_REVIEW_TYPE";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../../type/TMDB_STATUS_RESPONSE_TYPE";
import type { TMDB_TRANSLATION_TYPE } from "../../type/TMDB_TRANSLATION_TYPE";
import type { TMDB_VIDEO_TYPE } from "../../type/TMDB_VIDEO_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";
import type { TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE } from "../../type/TMDB_WATCH_PROVIDER_TYPE";

// =============================================================================
// Per-endpoint response shapes whose types are used inline
// at the call sites. The TMDB endpoints here return a
// `{ id, ...field }` envelope where the per-field array is
// a single TMDB-typed list — pin the wire shape with a
// dedicated zod schema per response kind so the runtime
// validation mirrors the static type.
// =============================================================================

const Z_MOVIE_TITLES_RESPONSE = z.object({
  id: z.number(),
  titles: TMDB_ALTERNATIVE_TITLES_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; titles: TMDB_ALTERNATIVE_TITLE_TYPE[] }>;

const Z_MOVIE_IMAGES_RESPONSE = z.object({
  id: z.number(),
  backdrops: TMDB_IMAGES_TYPE_Z_CONST,
  logos: TMDB_IMAGES_TYPE_Z_CONST,
  posters: TMDB_IMAGES_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  backdrops: TMDB_IMAGE_TYPE[];
  logos: TMDB_IMAGE_TYPE[];
  posters: TMDB_IMAGE_TYPE[];
}>;

const Z_MOVIE_KEYWORDS_RESPONSE = z.object({
  id: z.number(),
  keywords: TMDB_KEYWORDS_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; keywords: TMDB_KEYWORD_TYPE[] }>;

const Z_MOVIE_RELEASE_DATES_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_RELEASE_DATE_GROUPS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  results: TMDB_RELEASE_DATE_GROUP_TYPE[];
}>;

const Z_MOVIE_TRANSLATIONS_RESPONSE = z.object({
  id: z.number(),
  translations: TMDB_TRANSLATIONS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  translations: TMDB_TRANSLATION_TYPE[];
}>;

const Z_MOVIE_VIDEOS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_VIDEOS_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; results: TMDB_VIDEO_TYPE[] }>;

// =============================================================================

// Build the v3 movies namespace — every movie-related endpoint
// TMDB exposes. The list-shaped endpoints (`movie_popular`,
// `movie_top_rated`, `movie_now_playing`, `movie_upcoming`,
// `movie_latest`, `movie_changes_global`) live here alongside
// the per-id detail and sub-resource endpoints. New movie
// endpoints slot in here.
export const build_movies_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "movie_details"
  | "movie_alternative_titles"
  | "movie_changes"
  | "movie_credits"
  | "movie_external_ids"
  | "movie_images"
  | "movie_keywords"
  | "movie_lists"
  | "movie_recommendations"
  | "movie_release_dates"
  | "movie_reviews"
  | "movie_similar"
  | "movie_translations"
  | "movie_videos"
  | "movie_watch_providers"
  | "movie_latest"
  | "movie_now_playing"
  | "movie_popular"
  | "movie_top_rated"
  | "movie_upcoming"
  | "movie_changes_global"
  | "rate_movie"
  | "delete_movie_rating"
> => {
  return {
    movie_details: async (params) => {
      return tmdb_request_fun<TMDB_MOVIE_DETAILS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_DETAILS,
        { movie_id: params.movie_id },
        {
          query: {
            language: params.language,
            append_to_response: params.append_to_response,
          },
        },
        TMDB_MOVIE_DETAILS_TYPE_Z_CONST,
      );
    },
    movie_alternative_titles: async (params) => {
      return tmdb_request_fun<{
        id: number;
        titles: TMDB_ALTERNATIVE_TITLE_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_ALTERNATIVE_TITLES,
        { movie_id: params.movie_id },
        { query: { country: params.country } },
        Z_MOVIE_TITLES_RESPONSE,
      );
    },
    movie_changes: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_CHANGES_BY_ID,
        { movie_id: params.movie_id },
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
    movie_credits: async (params) => {
      return tmdb_request_fun<TMDB_MOVIE_CREDITS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_CREDITS,
        { movie_id: params.movie_id },
        { query: { language: params.language } },
        TMDB_MOVIE_CREDITS_TYPE_Z_CONST,
      );
    },
    movie_external_ids: async (params) => {
      return tmdb_request_fun<TMDB_EXTERNAL_IDS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_EXTERNAL_IDS,
        { movie_id: params.movie_id },
        {},
        TMDB_EXTERNAL_IDS_TYPE_Z_CONST,
      );
    },
    movie_images: async (params) => {
      return tmdb_request_fun<{
        id: number;
        backdrops: TMDB_IMAGE_TYPE[];
        logos: TMDB_IMAGE_TYPE[];
        posters: TMDB_IMAGE_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_IMAGES,
        { movie_id: params.movie_id },
        {
          query: {
            language: params.language,
            include_image_language: params.include_image_language,
          },
        },
        Z_MOVIE_IMAGES_RESPONSE,
      );
    },
    movie_keywords: async (params) => {
      return tmdb_request_fun<{ id: number; keywords: TMDB_KEYWORD_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_KEYWORDS,
        { movie_id: params.movie_id },
        {},
        Z_MOVIE_KEYWORDS_RESPONSE,
      );
    },
    movie_lists: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_LIST_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_LISTS,
        { movie_id: params.movie_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_LIST_TYPE_Z_CONST),
      );
    },
    movie_recommendations: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_RECOMMENDATIONS,
        { movie_id: params.movie_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    movie_release_dates: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: TMDB_RELEASE_DATE_GROUP_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_RELEASE_DATES,
        { movie_id: params.movie_id },
        {},
        Z_MOVIE_RELEASE_DATES_RESPONSE,
      );
    },
    movie_reviews: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_REVIEW_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_REVIEWS,
        { movie_id: params.movie_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_REVIEW_TYPE_Z_CONST),
      );
    },
    movie_similar: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_SIMILAR,
        { movie_id: params.movie_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    movie_translations: async (params) => {
      return tmdb_request_fun<{
        id: number;
        translations: TMDB_TRANSLATION_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_TRANSLATIONS,
        { movie_id: params.movie_id },
        {},
        Z_MOVIE_TRANSLATIONS_RESPONSE,
      );
    },
    movie_videos: async (params) => {
      return tmdb_request_fun<{ id: number; results: TMDB_VIDEO_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_VIDEOS,
        { movie_id: params.movie_id },
        { query: { language: params.language } },
        Z_MOVIE_VIDEOS_RESPONSE,
      );
    },
    movie_watch_providers: async (params) => {
      return tmdb_request_fun<TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_WATCH_PROVIDERS,
        { movie_id: params.movie_id },
        {},
        TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE_Z_CONST,
      );
    },
    movie_latest: async (params) => {
      return tmdb_request_fun<TMDB_MOVIE_DETAILS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_LATEST,
        {},
        { query: { language: params.language } },
        TMDB_MOVIE_DETAILS_TYPE_Z_CONST,
      );
    },
    movie_now_playing: async (params) => {
      return tmdb_request_fun<TMDB_MOVIE_DATE_PAGINATED_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_NOW_PLAYING,
        {},
        {
          query: {
            language: params.language,
            page: params.page,
            region: params.region,
          },
        },
        TMDB_MOVIE_DATE_PAGINATED_TYPE_Z_CONST,
      );
    },
    movie_popular: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_POPULAR,
        {},
        {
          query: {
            language: params.language,
            page: params.page,
            region: params.region,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    movie_top_rated: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_TOP_RATED,
        {},
        {
          query: {
            language: params.language,
            page: params.page,
            region: params.region,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    movie_upcoming: async (params) => {
      return tmdb_request_fun<TMDB_MOVIE_DATE_PAGINATED_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_UPCOMING,
        {},
        {
          query: {
            language: params.language,
            page: params.page,
            region: params.region,
          },
        },
        TMDB_MOVIE_DATE_PAGINATED_TYPE_Z_CONST,
      );
    },
    movie_changes_global: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_CHANGES,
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
    rate_movie: async (params, body) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_RATING,
        { movie_id: params.movie_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
          query: {
            session_id,
            guest_session_id: params.guest_session_id,
          },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    delete_movie_rating: async (params) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.MOVIE_RATING,
        { movie_id: params.movie_id },
        {
          method: "DELETE",
          query: {
            session_id,
            guest_session_id: params.guest_session_id,
          },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
