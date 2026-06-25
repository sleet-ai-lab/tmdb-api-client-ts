// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_ACCOUNT_LIST_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_ACCOUNT_TYPE";
import { TMDB_ALTERNATIVE_TITLES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_ALTERNATIVE_TITLE_TYPE";
import { TMDB_CAST_MEMBERS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CAST_MEMBER_TYPE";
import { TMDB_CHANGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CHANGES_TYPE";
import { TMDB_CONTENT_RATINGS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CONTENT_RATING_TYPE";
import { TMDB_CREW_MEMBERS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_CREW_MEMBER_TYPE";
import { TMDB_EXTERNAL_IDS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_EXTERNAL_IDS_TYPE";
import { TMDB_IMAGES_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_IMAGE_TYPE";
import { TMDB_KEYWORDS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_KEYWORD_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_REVIEW_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_REVIEW_TYPE";
import { TMDB_STATUS_RESPONSE_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_STATUS_RESPONSE_TYPE";
import { TMDB_TV_CREDITS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_TV_CREDITS_TYPE";
import { TMDB_TV_DETAILS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_TV_DETAILS_TYPE";
import {
  TMDB_TV_EPISODE_TYPE_Z_CONST,
  TMDB_TV_GUEST_STAR_TYPE_Z_CONST,
  TMDB_TV_SEASON_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_TV_SEASON_TYPE";
import {
  TMDB_TV_EPISODE_GROUPS_TYPE_Z_CONST,
  TMDB_TV_EPISODE_GROUP_DETAIL_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_TV_EPISODE_GROUP_TYPE";
import { TMDB_TV_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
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
import type { TMDB_CAST_MEMBER_TYPE } from "../../type/TMDB_CAST_MEMBER_TYPE";
import type { TMDB_CHANGES_TYPE } from "../../type/TMDB_CHANGES_TYPE";
import type { TMDB_CONTENT_RATING_TYPE } from "../../type/TMDB_CONTENT_RATING_TYPE";
import type { TMDB_CREW_MEMBER_TYPE } from "../../type/TMDB_CREW_MEMBER_TYPE";
import type { TMDB_EXTERNAL_IDS_TYPE } from "../../type/TMDB_EXTERNAL_IDS_TYPE";
import type { TMDB_IMAGE_TYPE } from "../../type/TMDB_IMAGE_TYPE";
import type { TMDB_KEYWORD_TYPE } from "../../type/TMDB_KEYWORD_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_REVIEW_TYPE } from "../../type/TMDB_REVIEW_TYPE";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../../type/TMDB_STATUS_RESPONSE_TYPE";
import type { TMDB_TRANSLATION_TYPE } from "../../type/TMDB_TRANSLATION_TYPE";
import type { TMDB_TV_CREDITS_TYPE } from "../../type/TMDB_TV_CREDITS_TYPE";
import type { TMDB_TV_DETAILS_TYPE } from "../../type/TMDB_TV_DETAILS_TYPE";
import type {
  TMDB_TV_EPISODE_TYPE,
  TMDB_TV_GUEST_STAR_TYPE,
  TMDB_TV_SEASON_TYPE,
} from "../../type/TMDB_TV_SEASON_TYPE";
import type { TMDB_TV_EPISODE_GROUP_TYPE } from "../../type/TMDB_TV_EPISODE_GROUP_TYPE";
import type { TMDB_TV_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_VIDEO_TYPE } from "../../type/TMDB_VIDEO_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";
import type { TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE } from "../../type/TMDB_WATCH_PROVIDER_TYPE";

// =============================================================================
// Local response-shape schemas for TV endpoints whose wire
// format is a `{ id, results: [...] }` or `{ id, ...field }`
// envelope over a typed array. The TS type is inlined at the
// call site; the zod schema is the runtime counterpart.
// =============================================================================

const Z_TV_ALTERNATIVE_TITLES_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_ALTERNATIVE_TITLES_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  results: TMDB_ALTERNATIVE_TITLE_TYPE[];
}>;

const Z_TV_CONTENT_RATINGS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_CONTENT_RATINGS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  results: TMDB_CONTENT_RATING_TYPE[];
}>;

const Z_TV_CREDITS_RESPONSE = z.object({
  id: z.number(),
  cast: TMDB_CAST_MEMBERS_TYPE_Z_CONST,
  crew: TMDB_CREW_MEMBERS_TYPE_Z_CONST,
}) satisfies z.ZodType<TMDB_TV_CREDITS_TYPE>;

const Z_TV_EPISODE_GROUPS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_TV_EPISODE_GROUPS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  results: TMDB_TV_EPISODE_GROUP_TYPE[];
}>;

const Z_TV_EXTERNAL_IDS_RESPONSE = TMDB_EXTERNAL_IDS_TYPE_Z_CONST;

const Z_TV_IMAGES_RESPONSE = z.object({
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

const Z_TV_KEYWORDS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_KEYWORDS_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; results: TMDB_KEYWORD_TYPE[] }>;

const Z_TV_SCREENED_THEATRICALLY_RESPONSE = z.object({
  id: z.number(),
  results: z.array(
    z.object({
      id: z.number(),
      episode_number: z.number(),
      season_number: z.number(),
    }),
  ),
}) satisfies z.ZodType<{
  id: number;
  results: { id: number; episode_number: number; season_number: number }[];
}>;

const Z_TV_SEASON_IMAGES_RESPONSE = z.object({
  id: z.number(),
  posters: TMDB_IMAGES_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; posters: TMDB_IMAGE_TYPE[] }>;

const Z_TV_SEASON_TRANSLATIONS_RESPONSE = z.object({
  id: z.number(),
  translations: TMDB_TRANSLATIONS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  translations: TMDB_TRANSLATION_TYPE[];
}>;

const Z_TV_SEASON_VIDEOS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_VIDEOS_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; results: TMDB_VIDEO_TYPE[] }>;

const Z_TV_SEASON_CREDITS_RESPONSE = z.object({
  id: z.number(),
  cast: TMDB_CAST_MEMBERS_TYPE_Z_CONST,
  crew: TMDB_CREW_MEMBERS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  cast: TMDB_CAST_MEMBER_TYPE[];
  crew: TMDB_CREW_MEMBER_TYPE[];
}>;

const Z_TV_SEASON_ACCOUNT_STATES_RESPONSE = z.object({
  id: z.number(),
  results: z.array(
    z.object({
      id: z.number(),
      episode_number: z.number(),
      rated: z.union([z.object({ value: z.number() }), z.boolean()]),
    }),
  ),
}) satisfies z.ZodType<{
  id: number;
  results: {
    id: number;
    episode_number: number;
    rated: { value: number } | boolean;
  }[];
}>;

const Z_TV_TRANSLATIONS_RESPONSE = z.object({
  id: z.number(),
  translations: TMDB_TRANSLATIONS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  translations: TMDB_TRANSLATION_TYPE[];
}>;

const Z_TV_VIDEOS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_VIDEOS_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; results: TMDB_VIDEO_TYPE[] }>;

const Z_TV_EPISODE_RESPONSE = z.object({
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
  air_date: z.string(),
  episode_number: z.number(),
  episode_type: z.string().optional(),
  production_code: z.string(),
  runtime: z.number().nullable(),
  season_number: z.number(),
  show_id: z.number().optional(),
  still_path: z.string().nullable(),
  crew: TMDB_CREW_MEMBERS_TYPE_Z_CONST.optional(),
  guest_stars: z.array(TMDB_TV_GUEST_STAR_TYPE_Z_CONST).optional(),
}) satisfies z.ZodType<TMDB_TV_EPISODE_TYPE>;

const Z_TV_EPISODE_ACCOUNT_STATES_RESPONSE = z.object({
  id: z.number(),
  rated: z.union([z.object({ value: z.number() }), z.boolean()]),
}) satisfies z.ZodType<{
  id: number;
  rated: { value: number } | boolean;
}>;

const Z_TV_EPISODE_CREDITS_RESPONSE = z.object({
  id: z.number(),
  cast: TMDB_CAST_MEMBERS_TYPE_Z_CONST,
  crew: TMDB_CREW_MEMBERS_TYPE_Z_CONST,
  guest_stars: z.array(TMDB_TV_GUEST_STAR_TYPE_Z_CONST),
}) satisfies z.ZodType<{
  id: number;
  cast: TMDB_CAST_MEMBER_TYPE[];
  crew: TMDB_CREW_MEMBER_TYPE[];
  guest_stars: TMDB_TV_GUEST_STAR_TYPE[];
}>;

const Z_TV_EPISODE_EXTERNAL_IDS_RESPONSE = TMDB_EXTERNAL_IDS_TYPE_Z_CONST;

const Z_TV_EPISODE_IMAGES_RESPONSE = z.object({
  id: z.number(),
  stills: TMDB_IMAGES_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; stills: TMDB_IMAGE_TYPE[] }>;

const Z_TV_EPISODE_TRANSLATIONS_RESPONSE = z.object({
  id: z.number(),
  translations: TMDB_TRANSLATIONS_TYPE_Z_CONST,
}) satisfies z.ZodType<{
  id: number;
  translations: TMDB_TRANSLATION_TYPE[];
}>;

const Z_TV_EPISODE_VIDEOS_RESPONSE = z.object({
  id: z.number(),
  results: TMDB_VIDEOS_TYPE_Z_CONST,
}) satisfies z.ZodType<{ id: number; results: TMDB_VIDEO_TYPE[] }>;

const Z_TV_ACCOUNT_STATES_RESPONSE = z.object({
  id: z.number(),
  favorite: z.boolean(),
  rated: z.union([z.object({ value: z.number() }), z.boolean()]),
  watchlist: z.boolean(),
}) satisfies z.ZodType<{
  id: number;
  favorite: boolean;
  rated: { value: number } | boolean;
  watchlist: boolean;
}>;

const Z_TV_EPISODE_GROUP_RESPONSE = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  episode_count: z.number(),
  group_count: z.number(),
  network: z
    .object({
      id: z.number(),
      logo_path: z.string().nullable(),
      name: z.string(),
      origin_country: z.string(),
    })
    .nullable(),
  type: z.number(),
}) satisfies z.ZodType<{
  id: string;
  name: string;
  description: string;
  episode_count: number;
  group_count: number;
  network: {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
  } | null;
  type: number;
}>;

// =============================================================================
// Local schemas for TV aggregate-credits shapes (used by
// `/tv/{id}/aggregate_credits` and the season variant).
// =============================================================================

const Z_AGGREGATE_CREDITS_CAST = z.object({
  id: z.number(),
  name: z.string(),
  original_name: z.string(),
  gender: z.number().nullable(),
  known_for_department: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  roles: z.array(
    z.object({
      credit_id: z.string(),
      character: z.string(),
      episode_count: z.number(),
    }),
  ),
  total_episode_count: z.number(),
  order: z.number(),
});

const Z_AGGREGATE_CREDITS_CREW = z.object({
  id: z.number(),
  name: z.string(),
  original_name: z.string(),
  gender: z.number().nullable(),
  known_for_department: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  jobs: z.array(
    z.object({
      credit_id: z.string(),
      job: z.string(),
      episode_count: z.number(),
    }),
  ),
  department: z.string(),
  total_episode_count: z.number(),
});

const Z_AGGREGATE_CREDITS_RESPONSE = z.object({
  id: z.number(),
  cast: z.array(Z_AGGREGATE_CREDITS_CAST),
  crew: z.array(Z_AGGREGATE_CREDITS_CREW),
}) satisfies z.ZodType<{
  id: number;
  cast: {
    id: number;
    name: string;
    original_name: string;
    gender: number | null;
    known_for_department: string;
    popularity: number;
    profile_path: string | null;
    roles: { credit_id: string; character: string; episode_count: number }[];
    total_episode_count: number;
    order: number;
  }[];
  crew: {
    id: number;
    name: string;
    original_name: string;
    gender: number | null;
    known_for_department: string;
    popularity: number;
    profile_path: string | null;
    jobs: { credit_id: string; job: string; episode_count: number }[];
    department: string;
    total_episode_count: number;
  }[];
}>;

// =============================================================================

// Build the v3 tv namespace — every TV-related endpoint TMDB
// exposes. Includes the season and episode sub-resources (which
// share the `/tv/{tv_id}` prefix). The list-shaped endpoints
// (`tv_popular`, `tv_top_rated`, `tv_airing_today`,
// `tv_on_the_air`, `tv_latest`, `tv_changes_global`) live here
// alongside the per-id detail and sub-resource endpoints.
export const build_tv_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "tv_details"
  | "tv_account_states"
  | "tv_aggregate_credits"
  | "tv_alternative_titles"
  | "tv_changes"
  | "tv_content_ratings"
  | "tv_credits"
  | "tv_episode_groups"
  | "tv_external_ids"
  | "tv_images"
  | "tv_keywords"
  | "tv_lists"
  | "tv_recommendations"
  | "tv_reviews"
  | "tv_screened_theatrically"
  | "tv_similar"
  | "tv_translations"
  | "tv_videos"
  | "tv_watch_providers"
  | "tv_season"
  | "tv_season_account_states"
  | "tv_season_aggregate_credits"
  | "tv_season_changes"
  | "tv_season_credits"
  | "tv_season_external_ids"
  | "tv_season_images"
  | "tv_season_translations"
  | "tv_season_videos"
  | "tv_season_watch_providers"
  | "tv_episode"
  | "tv_episode_account_states"
  | "tv_episode_changes"
  | "tv_episode_credits"
  | "tv_episode_external_ids"
  | "tv_episode_images"
  | "tv_episode_translations"
  | "tv_episode_videos"
  | "tv_episode_group"
  | "tv_latest"
  | "tv_airing_today"
  | "tv_on_the_air"
  | "tv_popular"
  | "tv_top_rated"
  | "tv_changes_global"
  | "rate_tv"
  | "delete_tv_rating"
  | "rate_episode"
  | "delete_episode_rating"
> => {
  return {
    tv_details: async (params) => {
      return tmdb_request_fun<TMDB_TV_DETAILS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_DETAILS,
        { tv_id: params.tv_id },
        {
          query: {
            language: params.language,
            append_to_response: params.append_to_response,
          },
        },
        TMDB_TV_DETAILS_TYPE_Z_CONST,
      );
    },
    tv_account_states: async (params) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<{
        id: number;
        favorite: boolean;
        rated: { value: number } | boolean;
        watchlist: boolean;
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_ACCOUNT_STATES,
        { tv_id: params.tv_id },
        {
          query: {
            session_id,
            guest_session_id: params.guest_session_id,
          },
        },
        Z_TV_ACCOUNT_STATES_RESPONSE,
      );
    },
    tv_aggregate_credits: async (params) => {
      return tmdb_request_fun<{
        id: number;
        cast: {
          id: number;
          name: string;
          original_name: string;
          gender: number | null;
          known_for_department: string;
          popularity: number;
          profile_path: string | null;
          roles: {
            credit_id: string;
            character: string;
            episode_count: number;
          }[];
          total_episode_count: number;
          order: number;
        }[];
        crew: {
          id: number;
          name: string;
          original_name: string;
          gender: number | null;
          known_for_department: string;
          popularity: number;
          profile_path: string | null;
          jobs: { credit_id: string; job: string; episode_count: number }[];
          department: string;
          total_episode_count: number;
        }[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_AGGREGATE_CREDITS,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_AGGREGATE_CREDITS_RESPONSE,
      );
    },
    tv_alternative_titles: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: TMDB_ALTERNATIVE_TITLE_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_ALTERNATIVE_TITLES,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_TV_ALTERNATIVE_TITLES_RESPONSE,
      );
    },
    tv_changes: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_CHANGES_BY_ID,
        { tv_id: params.tv_id },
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
    tv_content_ratings: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: TMDB_CONTENT_RATING_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_CONTENT_RATINGS,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_TV_CONTENT_RATINGS_RESPONSE,
      );
    },
    tv_credits: async (params) => {
      return tmdb_request_fun<TMDB_TV_CREDITS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_CREDITS,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_TV_CREDITS_RESPONSE,
      );
    },
    tv_episode_groups: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: TMDB_TV_EPISODE_GROUP_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_EPISODE_GROUPS,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_TV_EPISODE_GROUPS_RESPONSE,
      );
    },
    tv_external_ids: async (params) => {
      return tmdb_request_fun<TMDB_EXTERNAL_IDS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_EXTERNAL_IDS,
        { tv_id: params.tv_id },
        {},
        Z_TV_EXTERNAL_IDS_RESPONSE,
      );
    },
    tv_images: async (params) => {
      return tmdb_request_fun<{
        id: number;
        backdrops: TMDB_IMAGE_TYPE[];
        logos: TMDB_IMAGE_TYPE[];
        posters: TMDB_IMAGE_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_IMAGES,
        { tv_id: params.tv_id },
        {
          query: {
            language: params.language,
            include_image_language: params.include_image_language,
          },
        },
        Z_TV_IMAGES_RESPONSE,
      );
    },
    tv_keywords: async (params) => {
      return tmdb_request_fun<{ id: number; results: TMDB_KEYWORD_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_KEYWORDS,
        { tv_id: params.tv_id },
        {},
        Z_TV_KEYWORDS_RESPONSE,
      );
    },
    tv_lists: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_LIST_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_LISTS,
        { tv_id: params.tv_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_LIST_TYPE_Z_CONST),
      );
    },
    tv_recommendations: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_RECOMMENDATIONS,
        { tv_id: params.tv_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    tv_reviews: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_REVIEW_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_REVIEWS,
        { tv_id: params.tv_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_REVIEW_TYPE_Z_CONST),
      );
    },
    tv_screened_theatrically: async (params) => {
      return tmdb_request_fun<{
        id: number;
        results: {
          id: number;
          episode_number: number;
          season_number: number;
        }[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SCREENED_THEATRICALLY,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_TV_SCREENED_THEATRICALLY_RESPONSE,
      );
    },
    tv_similar: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SIMILAR,
        { tv_id: params.tv_id },
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    tv_translations: async (params) => {
      return tmdb_request_fun<{
        id: number;
        translations: TMDB_TRANSLATION_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_TRANSLATIONS,
        { tv_id: params.tv_id },
        {},
        Z_TV_TRANSLATIONS_RESPONSE,
      );
    },
    tv_videos: async (params) => {
      return tmdb_request_fun<{ id: number; results: TMDB_VIDEO_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_VIDEOS,
        { tv_id: params.tv_id },
        { query: { language: params.language } },
        Z_TV_VIDEOS_RESPONSE,
      );
    },
    tv_watch_providers: async (params) => {
      return tmdb_request_fun<TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_WATCH_PROVIDERS,
        { tv_id: params.tv_id },
        {},
        TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE_Z_CONST,
      );
    },
    tv_season: async (params) => {
      return tmdb_request_fun<TMDB_TV_SEASON_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        {
          query: {
            language: params.language,
            append_to_response: params.append_to_response,
          },
        },
        TMDB_TV_SEASON_TYPE_Z_CONST,
      );
    },
    tv_season_account_states: async (params) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<{
        id: number;
        results: {
          id: number;
          episode_number: number;
          rated: { value: number } | boolean;
        }[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_ACCOUNT_STATES,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        {
          query: {
            session_id,
            guest_session_id: params.guest_session_id,
            language: params.language,
          },
        },
        Z_TV_SEASON_ACCOUNT_STATES_RESPONSE,
      );
    },
    tv_season_aggregate_credits: async (params) => {
      return tmdb_request_fun<{
        id: number;
        cast: {
          id: number;
          name: string;
          original_name: string;
          gender: number | null;
          known_for_department: string;
          popularity: number;
          profile_path: string | null;
          roles: {
            credit_id: string;
            character: string;
            episode_count: number;
          }[];
          total_episode_count: number;
          order: number;
        }[];
        crew: {
          id: number;
          name: string;
          original_name: string;
          gender: number | null;
          known_for_department: string;
          popularity: number;
          profile_path: string | null;
          jobs: { credit_id: string; job: string; episode_count: number }[];
          department: string;
          total_episode_count: number;
        }[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_AGGREGATE_CREDITS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        { query: { language: params.language } },
        Z_AGGREGATE_CREDITS_RESPONSE,
      );
    },
    tv_season_changes: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_CHANGES,
        { season_id: params.season_id },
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
    tv_season_credits: async (params) => {
      return tmdb_request_fun<{
        id: number;
        cast: TMDB_CAST_MEMBER_TYPE[];
        crew: TMDB_CREW_MEMBER_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_CREDITS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        { query: { language: params.language } },
        Z_TV_SEASON_CREDITS_RESPONSE,
      );
    },
    tv_season_external_ids: async (params) => {
      return tmdb_request_fun<TMDB_EXTERNAL_IDS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EXTERNAL_IDS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        {},
        Z_TV_EPISODE_EXTERNAL_IDS_RESPONSE,
      );
    },
    tv_season_images: async (params) => {
      return tmdb_request_fun<{ id: number; posters: TMDB_IMAGE_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_IMAGES,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        {
          query: {
            language: params.language,
            include_image_language: params.include_image_language,
          },
        },
        Z_TV_SEASON_IMAGES_RESPONSE,
      );
    },
    tv_season_translations: async (params) => {
      return tmdb_request_fun<{
        id: number;
        translations: TMDB_TRANSLATION_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_TRANSLATIONS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        { query: { language: params.language } },
        Z_TV_SEASON_TRANSLATIONS_RESPONSE,
      );
    },
    tv_season_videos: async (params) => {
      return tmdb_request_fun<{ id: number; results: TMDB_VIDEO_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_VIDEOS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        { query: { language: params.language } },
        Z_TV_SEASON_VIDEOS_RESPONSE,
      );
    },
    tv_season_watch_providers: async (params) => {
      return tmdb_request_fun<TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_WATCH_PROVIDERS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
        },
        {},
        TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE_Z_CONST,
      );
    },
    tv_episode: async (params) => {
      return tmdb_request_fun<TMDB_TV_EPISODE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        {
          query: {
            language: params.language,
            append_to_response: params.append_to_response,
          },
        },
        Z_TV_EPISODE_RESPONSE,
      );
    },
    tv_episode_account_states: async (params) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<{
        id: number;
        rated: { value: number } | boolean;
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_ACCOUNT_STATES,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        {
          query: {
            session_id,
            guest_session_id: params.guest_session_id,
          },
        },
        Z_TV_EPISODE_ACCOUNT_STATES_RESPONSE,
      );
    },
    tv_episode_changes: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_EPISODE_CHANGES,
        { episode_id: params.episode_id },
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
    tv_episode_credits: async (params) => {
      return tmdb_request_fun<{
        id: number;
        cast: TMDB_CAST_MEMBER_TYPE[];
        crew: TMDB_CREW_MEMBER_TYPE[];
        guest_stars: TMDB_TV_GUEST_STAR_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_CREDITS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        { query: { language: params.language } },
        Z_TV_EPISODE_CREDITS_RESPONSE,
      );
    },
    tv_episode_external_ids: async (params) => {
      return tmdb_request_fun<TMDB_EXTERNAL_IDS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_EXTERNAL_IDS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        {},
        Z_TV_EPISODE_EXTERNAL_IDS_RESPONSE,
      );
    },
    tv_episode_images: async (params) => {
      return tmdb_request_fun<{ id: number; stills: TMDB_IMAGE_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_IMAGES,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        {
          query: {
            language: params.language,
            include_image_language: params.include_image_language,
          },
        },
        Z_TV_EPISODE_IMAGES_RESPONSE,
      );
    },
    tv_episode_translations: async (params) => {
      return tmdb_request_fun<{
        id: number;
        translations: TMDB_TRANSLATION_TYPE[];
      }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_TRANSLATIONS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        { query: { language: params.language } },
        Z_TV_EPISODE_TRANSLATIONS_RESPONSE,
      );
    },
    tv_episode_videos: async (params) => {
      return tmdb_request_fun<{ id: number; results: TMDB_VIDEO_TYPE[] }>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_VIDEOS,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
        { query: { language: params.language } },
        Z_TV_EPISODE_VIDEOS_RESPONSE,
      );
    },
    tv_episode_group: async (params) => {
      return tmdb_request_fun<
        import("../../type/TMDB_TV_EPISODE_GROUP_TYPE").TMDB_TV_EPISODE_GROUP_DETAIL_TYPE
      >(
        deps,
        TMDB_ENDPOINTS_V3.TV_EPISODE_GROUP,
        { tv_episode_group_id: params.tv_episode_group_id },
        { query: { language: params.language } },
        TMDB_TV_EPISODE_GROUP_DETAIL_TYPE_Z_CONST,
      );
    },
    tv_latest: async (params) => {
      return tmdb_request_fun<TMDB_TV_DETAILS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_LATEST,
        {},
        { query: { language: params.language } },
        TMDB_TV_DETAILS_TYPE_Z_CONST,
      );
    },
    tv_airing_today: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_AIRING_TODAY,
        {},
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    tv_on_the_air: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_ON_THE_AIR,
        {},
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    tv_popular: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_POPULAR,
        {},
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    tv_top_rated: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.TV_TOP_RATED,
        {},
        { query: { language: params.language, page: params.page } },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    tv_changes_global: async (params) => {
      return tmdb_request_fun<TMDB_CHANGES_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_CHANGES,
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
    rate_tv: async (params, body) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_RATING,
        { tv_id: params.tv_id },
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
    delete_tv_rating: async (params) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_RATING,
        { tv_id: params.tv_id },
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
    rate_episode: async (params, body) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_RATING,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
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
    delete_episode_rating: async (params) => {
      const session_id = params.session_id ?? deps.session_id;
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.TV_SEASON_EPISODE_RATING,
        {
          tv_id: params.tv_id,
          season_number: params.season_number,
          episode_number: params.episode_number,
        },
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
