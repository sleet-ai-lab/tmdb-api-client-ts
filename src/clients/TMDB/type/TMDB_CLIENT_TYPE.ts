// =============================================================================

import type { TMDB_FIND_EXTERNAL_SOURCE_TYPE } from "./TMDB_FIND_EXTERNAL_SOURCE_TYPE";
import type { TMDB_IMAGE_KIND_TYPE } from "./TMDB_IMAGE_KIND_TYPE";
import type { TMDB_TRENDING_TIME_WINDOW_TYPE } from "./TMDB_TRENDING_TIME_WINDOW_TYPE";
import type { TMDB_BODY_TYPE } from "./TMDB_REQUEST_OPTS_TYPE";

// =============================================================================

// Single TMDB API method signature: takes a fully-typed params
// object (path placeholders + optional query parameters, merged
// into one object) and returns the typed JSON response.
//
// The client factory binds the base URL, credentials, and fetch
// implementation via closure; this alias only describes the
// call shape that callers see.
//
// When `PARAMS` is `Record<string, never>` (the type-level
// "no parameters" marker) the `params` argument is dropped from
// the signature so callers can invoke the method with no
// arguments — `configuration()` rather than `configuration({})`.
// Methods with at least one parameter keep `params: PARAMS` as
// before; for methods where every field is optional (e.g.
// `{ language?: string }`) callers still pass an empty object
// — the impls default `params = {}` internally. Relaxing those
// to `params?:` would require either destructuring every field
// or sprinkling `params ?? {}` through ~100 method bodies; the
// cost outweighs the small ergonomic gain.
//
// `BODY` is the optional JSON request body for write methods
// (POST / PUT / DELETE with body). Read methods leave it
// unset. The body is typed loosely as `Record<string, unknown>`
// — TMDB's write payloads are flat objects with kind-specific
// field names that vary per endpoint; the endpoint's own
// params type pins the wire shape via TypeScript inference.
export type TMDB_METHOD_TYPE<
  PARAMS,
  RES,
  BODY extends TMDB_BODY_TYPE | null = null,
> = [PARAMS] extends [Record<string, never>]
  ? (body?: BODY) => Promise<RES>
  : (params: PARAMS, body?: BODY) => Promise<RES>;

// Re-export the body type for downstream code that needs to
// type body values explicitly.
export type { TMDB_BODY_TYPE };

// =============================================================================
// v3 — legacy REST API. The full v3 surface, grouped by
// resource. Each method is documented inline with the path
// template, query parameters, and write semantics. Methods
// that hit a `/v3/account/*` or `/v3/list/*` endpoint require
// a `session_id` (and an `account_id` path segment) — the
// caller passes them as query parameters.
// =============================================================================
export type TMDB_V3_CLIENT_TYPE = {
  // ---- search ----
  search_company: TMDB_METHOD_TYPE<
    { query: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_COMPANY_SEARCH_RESULT_TYPE").TMDB_COMPANY_SEARCH_RESULT_TYPE
    >
  >;
  search_collection: TMDB_METHOD_TYPE<
    { query: string; page?: number; language?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_COLLECTION_SEARCH_RESULT_TYPE").TMDB_COLLECTION_SEARCH_RESULT_TYPE
    >
  >;
  search_keyword: TMDB_METHOD_TYPE<
    { query: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_KEYWORD_TYPE").TMDB_KEYWORD_TYPE
    >
  >;
  search_movie: TMDB_METHOD_TYPE<
    {
      query: string;
      page?: number;
      year?: number;
      include_adult?: boolean;
      language?: string;
      region?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_SEARCH_RESULT_TYPE").TMDB_MOVIE_SEARCH_RESULT_TYPE
    >
  >;
  search_multi: TMDB_METHOD_TYPE<
    {
      query: string;
      page?: number;
      include_adult?: boolean;
      language?: string;
      region?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MULTI_SEARCH_RESULT_TYPE").TMDB_MULTI_SEARCH_RESULT_TYPE
    >
  >;
  search_person: TMDB_METHOD_TYPE<
    {
      query: string;
      page?: number;
      include_adult?: boolean;
      language?: string;
      region?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_PERSON_SEARCH_RESULT_TYPE").TMDB_PERSON_SEARCH_RESULT_TYPE
    >
  >;
  search_tv: TMDB_METHOD_TYPE<
    {
      query: string;
      page?: number;
      first_air_date_year?: number;
      include_adult?: boolean;
      language?: string;
      region?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_TV_SEARCH_RESULT_TYPE").TMDB_TV_SEARCH_RESULT_TYPE
    >
  >;

  // ---- find (external id → tmdb record) ----
  find: TMDB_METHOD_TYPE<
    {
      external_id: string;
      external_source: TMDB_FIND_EXTERNAL_SOURCE_TYPE;
      language?: string;
    },
    import("./TMDB_FIND_RESULT_TYPE").TMDB_FIND_RESULT_TYPE
  >;

  // ---- trending ----
  trending_all: TMDB_METHOD_TYPE<
    { time_window: TMDB_TRENDING_TIME_WINDOW_TYPE; language?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MULTI_SEARCH_RESULT_TYPE").TMDB_MULTI_SEARCH_RESULT_TYPE
    >
  >;
  trending_movie: TMDB_METHOD_TYPE<
    { time_window: TMDB_TRENDING_TIME_WINDOW_TYPE; language?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  trending_person: TMDB_METHOD_TYPE<
    { time_window: TMDB_TRENDING_TIME_WINDOW_TYPE; language?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_POPULAR_PERSON_TYPE").TMDB_POPULAR_PERSON_TYPE
    >
  >;
  trending_tv: TMDB_METHOD_TYPE<
    { time_window: TMDB_TRENDING_TIME_WINDOW_TYPE; language?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;

  // ---- discover ----
  discover_movie: TMDB_METHOD_TYPE<
    {
      language?: string;
      region?: string;
      sort_by?: string;
      include_adult?: boolean;
      include_video?: boolean;
      page?: number;
      primary_release_year?: number;
      year?: number;
      "primary_release_date.gte"?: string;
      "primary_release_date.lte"?: string;
      "release_date.gte"?: string;
      "release_date.lte"?: string;
      "vote_average.gte"?: number;
      "vote_average.lte"?: number;
      "vote_count.gte"?: number;
      "vote_count.lte"?: number;
      "with_runtime.gte"?: number;
      "with_runtime.lte"?: number;
      with_genres?: string;
      without_genres?: string;
      with_companies?: string;
      without_companies?: string;
      with_cast?: string;
      with_crew?: string;
      with_people?: string;
      with_keywords?: string;
      without_keywords?: string;
      with_original_language?: string;
      with_origin_country?: string;
      with_watch_providers?: string;
      without_watch_providers?: string;
      with_release_type?: number;
      watch_region?: string;
      with_watch_monetization_types?: string;
      certification?: string;
      "certification.gte"?: string;
      "certification.lte"?: string;
      certification_country?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  discover_tv: TMDB_METHOD_TYPE<
    {
      language?: string;
      sort_by?: string;
      page?: number;
      "first_air_date.gte"?: string;
      "first_air_date.lte"?: string;
      first_air_date_year?: number;
      "vote_average.gte"?: number;
      "vote_average.lte"?: number;
      "vote_count.gte"?: number;
      "vote_count.lte"?: number;
      "with_runtime.gte"?: number;
      "with_runtime.lte"?: number;
      with_genres?: string;
      without_genres?: string;
      with_networks?: string;
      with_companies?: string;
      with_countries?: string;
      with_original_language?: string;
      with_keywords?: string;
      without_keywords?: string;
      with_watch_providers?: string;
      without_watch_providers?: string;
      with_status?: string;
      with_type?: string;
      watch_region?: string;
      with_watch_monetization_types?: string;
      include_null_first_air_dates?: boolean;
      screened_theatrically?: boolean;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;

  // ---- movies ----
  movie_details: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string; append_to_response?: string },
    import("./TMDB_MOVIE_DETAILS_TYPE").TMDB_MOVIE_DETAILS_TYPE
  >;
  movie_alternative_titles: TMDB_METHOD_TYPE<
    { movie_id: number; country?: string },
    {
      id: number;
      titles: import("./TMDB_ALTERNATIVE_TITLE_TYPE").TMDB_ALTERNATIVE_TITLE_TYPE[];
    }
  >;
  movie_changes: TMDB_METHOD_TYPE<
    { movie_id: number; start_date?: string; end_date?: string; page?: number },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;
  movie_credits: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string },
    import("./TMDB_MOVIE_CREDITS_TYPE").TMDB_MOVIE_CREDITS_TYPE
  >;
  movie_external_ids: TMDB_METHOD_TYPE<
    { movie_id: number },
    import("./TMDB_EXTERNAL_IDS_TYPE").TMDB_EXTERNAL_IDS_TYPE
  >;
  movie_images: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string; include_image_language?: string },
    {
      id: number;
      backdrops: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
      logos: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
      posters: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
    }
  >;
  movie_keywords: TMDB_METHOD_TYPE<
    { movie_id: number },
    { id: number; keywords: import("./TMDB_KEYWORD_TYPE").TMDB_KEYWORD_TYPE[] }
  >;
  movie_lists: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_LIST_TYPE
    >
  >;
  movie_recommendations: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  movie_release_dates: TMDB_METHOD_TYPE<
    { movie_id: number },
    {
      id: number;
      results: import("./TMDB_RELEASE_DATE_TYPE").TMDB_RELEASE_DATE_GROUP_TYPE[];
    }
  >;
  movie_reviews: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_REVIEW_TYPE").TMDB_REVIEW_TYPE
    >
  >;
  movie_similar: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  movie_translations: TMDB_METHOD_TYPE<
    { movie_id: number },
    {
      id: number;
      translations: import("./TMDB_TRANSLATION_TYPE").TMDB_TRANSLATION_TYPE[];
    }
  >;
  movie_videos: TMDB_METHOD_TYPE<
    { movie_id: number; language?: string },
    { id: number; results: import("./TMDB_VIDEO_TYPE").TMDB_VIDEO_TYPE[] }
  >;
  movie_watch_providers: TMDB_METHOD_TYPE<
    { movie_id: number },
    import("./TMDB_WATCH_PROVIDER_TYPE").TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE
  >;
  movie_latest: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_MOVIE_DETAILS_TYPE").TMDB_MOVIE_DETAILS_TYPE
  >;
  movie_now_playing: TMDB_METHOD_TYPE<
    { language?: string; page?: number; region?: string },
    import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_DATE_PAGINATED_TYPE
  >;
  movie_popular: TMDB_METHOD_TYPE<
    { language?: string; page?: number; region?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  movie_top_rated: TMDB_METHOD_TYPE<
    { language?: string; page?: number; region?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  movie_upcoming: TMDB_METHOD_TYPE<
    { language?: string; page?: number; region?: string },
    import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_DATE_PAGINATED_TYPE
  >;
  movie_changes_global: TMDB_METHOD_TYPE<
    { start_date?: string; end_date?: string; page?: number },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;

  // ---- tv ----
  tv_details: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string; append_to_response?: string },
    import("./TMDB_TV_DETAILS_TYPE").TMDB_TV_DETAILS_TYPE
  >;
  tv_account_states: TMDB_METHOD_TYPE<
    { tv_id: number; session_id?: string; guest_session_id?: string },
    {
      id: number;
      favorite: boolean;
      rated: { value: number } | boolean;
      watchlist: boolean;
    }
  >;
  tv_aggregate_credits: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    {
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
    }
  >;
  tv_alternative_titles: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    {
      id: number;
      results: import("./TMDB_ALTERNATIVE_TITLE_TYPE").TMDB_ALTERNATIVE_TITLE_TYPE[];
    }
  >;
  tv_changes: TMDB_METHOD_TYPE<
    { tv_id: number; start_date?: string; end_date?: string; page?: number },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;
  tv_content_ratings: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    {
      id: number;
      results: import("./TMDB_CONTENT_RATING_TYPE").TMDB_CONTENT_RATING_TYPE[];
    }
  >;
  tv_credits: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    import("./TMDB_TV_CREDITS_TYPE").TMDB_TV_CREDITS_TYPE
  >;
  tv_episode_groups: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    {
      id: number;
      results: import("./TMDB_TV_EPISODE_GROUP_TYPE").TMDB_TV_EPISODE_GROUP_TYPE[];
    }
  >;
  tv_external_ids: TMDB_METHOD_TYPE<
    { tv_id: number },
    import("./TMDB_EXTERNAL_IDS_TYPE").TMDB_EXTERNAL_IDS_TYPE
  >;
  tv_images: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string; include_image_language?: string },
    {
      id: number;
      backdrops: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
      logos: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
      posters: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
    }
  >;
  tv_keywords: TMDB_METHOD_TYPE<
    { tv_id: number },
    { id: number; results: import("./TMDB_KEYWORD_TYPE").TMDB_KEYWORD_TYPE[] }
  >;
  tv_lists: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_LIST_TYPE
    >
  >;
  tv_recommendations: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  tv_reviews: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_REVIEW_TYPE").TMDB_REVIEW_TYPE
    >
  >;
  tv_screened_theatrically: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    {
      id: number;
      results: { id: number; episode_number: number; season_number: number }[];
    }
  >;
  tv_similar: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  tv_translations: TMDB_METHOD_TYPE<
    { tv_id: number },
    {
      id: number;
      translations: import("./TMDB_TRANSLATION_TYPE").TMDB_TRANSLATION_TYPE[];
    }
  >;
  tv_videos: TMDB_METHOD_TYPE<
    { tv_id: number; language?: string },
    { id: number; results: import("./TMDB_VIDEO_TYPE").TMDB_VIDEO_TYPE[] }
  >;
  tv_watch_providers: TMDB_METHOD_TYPE<
    { tv_id: number },
    import("./TMDB_WATCH_PROVIDER_TYPE").TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE
  >;
  tv_season: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      language?: string;
      append_to_response?: string;
    },
    import("./TMDB_TV_SEASON_TYPE").TMDB_TV_SEASON_TYPE
  >;
  tv_season_account_states: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      session_id?: string;
      guest_session_id?: string;
      language?: string;
    },
    {
      id: number;
      results: {
        id: number;
        episode_number: number;
        rated: { value: number } | boolean;
      }[];
    }
  >;
  tv_season_aggregate_credits: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number; language?: string },
    {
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
    }
  >;
  tv_season_changes: TMDB_METHOD_TYPE<
    {
      season_id: number;
      start_date?: string;
      end_date?: string;
      page?: number;
    },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;
  tv_season_credits: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number; language?: string },
    {
      id: number;
      cast: import("./TMDB_CAST_MEMBER_TYPE").TMDB_CAST_MEMBER_TYPE[];
      crew: import("./TMDB_CREW_MEMBER_TYPE").TMDB_CREW_MEMBER_TYPE[];
    }
  >;
  tv_season_external_ids: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number },
    import("./TMDB_EXTERNAL_IDS_TYPE").TMDB_EXTERNAL_IDS_TYPE
  >;
  tv_season_images: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      language?: string;
      include_image_language?: string;
    },
    {
      id: number;
      posters: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
    }
  >;
  tv_season_translations: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number; language?: string },
    {
      id: number;
      translations: import("./TMDB_TRANSLATION_TYPE").TMDB_TRANSLATION_TYPE[];
    }
  >;
  tv_season_videos: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number; language?: string },
    { id: number; results: import("./TMDB_VIDEO_TYPE").TMDB_VIDEO_TYPE[] }
  >;
  tv_season_watch_providers: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number },
    import("./TMDB_WATCH_PROVIDER_TYPE").TMDB_WATCH_PROVIDERS_BY_COUNTRY_TYPE
  >;
  tv_episode: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      language?: string;
      append_to_response?: string;
    },
    {
      id: number;
      name: string;
      overview: string;
      vote_average: number;
      vote_count: number;
      air_date: string;
      episode_number: number;
      episode_type?: string;
      production_code: string;
      runtime: number | null;
      season_number: number;
      show_id?: number;
      still_path: string | null;
      crew?: import("./TMDB_CREW_MEMBER_TYPE").TMDB_CREW_MEMBER_TYPE[];
      guest_stars?: import("./TMDB_TV_SEASON_TYPE").TMDB_TV_GUEST_STAR_TYPE[];
    }
  >;
  tv_episode_account_states: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      session_id?: string;
      guest_session_id?: string;
    },
    {
      id: number;
      rated: { value: number } | boolean;
    }
  >;
  tv_episode_changes: TMDB_METHOD_TYPE<
    {
      episode_id: number;
      start_date?: string;
      end_date?: string;
      page?: number;
    },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;
  tv_episode_credits: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      language?: string;
    },
    {
      id: number;
      cast: import("./TMDB_CAST_MEMBER_TYPE").TMDB_CAST_MEMBER_TYPE[];
      crew: import("./TMDB_CREW_MEMBER_TYPE").TMDB_CREW_MEMBER_TYPE[];
      guest_stars: import("./TMDB_TV_SEASON_TYPE").TMDB_TV_GUEST_STAR_TYPE[];
    }
  >;
  tv_episode_external_ids: TMDB_METHOD_TYPE<
    { tv_id: number; season_number: number; episode_number: number },
    import("./TMDB_EXTERNAL_IDS_TYPE").TMDB_EXTERNAL_IDS_TYPE
  >;
  tv_episode_images: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      language?: string;
      include_image_language?: string;
    },
    {
      id: number;
      stills: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
    }
  >;
  tv_episode_translations: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      language?: string;
    },
    {
      id: number;
      translations: import("./TMDB_TRANSLATION_TYPE").TMDB_TRANSLATION_TYPE[];
    }
  >;
  tv_episode_videos: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      language?: string;
    },
    { id: number; results: import("./TMDB_VIDEO_TYPE").TMDB_VIDEO_TYPE[] }
  >;
  tv_episode_group: TMDB_METHOD_TYPE<
    { tv_episode_group_id: string; language?: string },
    import("./TMDB_TV_EPISODE_GROUP_TYPE").TMDB_TV_EPISODE_GROUP_DETAIL_TYPE
  >;
  tv_latest: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_TV_DETAILS_TYPE").TMDB_TV_DETAILS_TYPE
  >;
  tv_airing_today: TMDB_METHOD_TYPE<
    { language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  tv_on_the_air: TMDB_METHOD_TYPE<
    { language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  tv_popular: TMDB_METHOD_TYPE<
    { language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  tv_top_rated: TMDB_METHOD_TYPE<
    { language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  tv_changes_global: TMDB_METHOD_TYPE<
    { start_date?: string; end_date?: string; page?: number },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;

  // ---- people ----
  person: TMDB_METHOD_TYPE<
    { person_id: number; language?: string; append_to_response?: string },
    import("./TMDB_PERSON_TYPE").TMDB_PERSON_TYPE
  >;
  person_changes: TMDB_METHOD_TYPE<
    {
      person_id: number;
      start_date?: string;
      end_date?: string;
      page?: number;
    },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;
  person_combined_credits: TMDB_METHOD_TYPE<
    { person_id: number; language?: string },
    {
      id: number;
      cast: import("./TMDB_PERSON_CREDITS_CAST_TYPE").TMDB_PERSON_CREDITS_CAST_TYPE[];
      crew: import("./TMDB_PERSON_CREDITS_CREW_TYPE").TMDB_PERSON_CREDITS_CREW_TYPE[];
    }
  >;
  person_external_ids: TMDB_METHOD_TYPE<
    { person_id: number },
    import("./TMDB_EXTERNAL_IDS_TYPE").TMDB_EXTERNAL_IDS_TYPE
  >;
  person_images: TMDB_METHOD_TYPE<
    { person_id: number },
    { id: number; profiles: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[] }
  >;
  person_movie_credits: TMDB_METHOD_TYPE<
    { person_id: number; language?: string },
    import("./TMDB_PERSON_MOVIE_CREDITS_TYPE").TMDB_PERSON_MOVIE_CREDITS_TYPE
  >;
  person_tagged_images: TMDB_METHOD_TYPE<
    { person_id: number; page?: number; language?: string },
    {
      id: number;
      page: number;
      results: import("./TMDB_POPULAR_PERSON_TYPE").TMDB_TAGGED_IMAGE_TYPE[];
      total_pages: number;
      total_results: number;
    }
  >;
  person_translations: TMDB_METHOD_TYPE<
    { person_id: number; language?: string },
    {
      id: number;
      translations: import("./TMDB_TRANSLATION_TYPE").TMDB_TRANSLATION_TYPE[];
    }
  >;
  person_tv_credits: TMDB_METHOD_TYPE<
    { person_id: number; language?: string },
    import("./TMDB_PERSON_TV_CREDITS_TYPE").TMDB_PERSON_TV_CREDITS_TYPE
  >;
  person_latest: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_PERSON_TYPE").TMDB_PERSON_TYPE
  >;
  person_popular: TMDB_METHOD_TYPE<
    { language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_POPULAR_PERSON_TYPE").TMDB_POPULAR_PERSON_TYPE
    >
  >;
  person_changes_global: TMDB_METHOD_TYPE<
    { start_date?: string; end_date?: string; page?: number },
    import("./TMDB_CHANGES_TYPE").TMDB_CHANGES_TYPE
  >;

  // ---- credits ----
  credit: TMDB_METHOD_TYPE<
    { credit_id: string },
    import("./TMDB_CREDIT_DETAIL_TYPE").TMDB_CREDIT_DETAIL_TYPE
  >;

  // ---- collections ----
  collection_details: TMDB_METHOD_TYPE<
    { collection_id: number; language?: string },
    import("./TMDB_COLLECTION_TYPE").TMDB_COLLECTION_TYPE
  >;
  collection_images: TMDB_METHOD_TYPE<
    {
      collection_id: number;
      language?: string;
      include_image_language?: string;
    },
    {
      id: number;
      backdrops: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
      posters: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
    }
  >;
  collection_translations: TMDB_METHOD_TYPE<
    { collection_id: number; language?: string },
    {
      id: number;
      translations: import("./TMDB_TRANSLATION_TYPE").TMDB_TRANSLATION_TYPE[];
    }
  >;

  // ---- companies ----
  company_details: TMDB_METHOD_TYPE<
    { company_id: number },
    import("./TMDB_COMPANY_TYPE").TMDB_COMPANY_TYPE
  >;
  company_alternative_names: TMDB_METHOD_TYPE<
    { company_id: number },
    {
      id: number;
      results: import("./TMDB_COMPANY_DETAILS_TYPES").TMDB_COMPANY_ALTERNATIVE_NAME_TYPE[];
    }
  >;
  company_images: TMDB_METHOD_TYPE<
    { company_id: number },
    {
      id: number;
      logos: import("./TMDB_COMPANY_DETAILS_TYPES").TMDB_COMPANY_LOGO_TYPE[];
    }
  >;

  // ---- networks ----
  network_details: TMDB_METHOD_TYPE<
    { network_id: number },
    import("./TMDB_NETWORK_TYPE_DETAIL").TMDB_NETWORK_TYPE_DETAIL
  >;
  network_alternative_names: TMDB_METHOD_TYPE<
    { network_id: number },
    {
      id: number;
      results: import("./TMDB_NETWORK_TYPE_DETAIL").TMDB_NETWORK_ALTERNATIVE_NAME_TYPE[];
    }
  >;
  network_images: TMDB_METHOD_TYPE<
    { network_id: number },
    {
      id: number;
      logos: import("./TMDB_IMAGE_TYPE").TMDB_IMAGE_TYPE[];
    }
  >;

  // ---- keywords ----
  keyword_details: TMDB_METHOD_TYPE<
    { keyword_id: number },
    import("./TMDB_KEYWORD_DETAIL_TYPE").TMDB_KEYWORD_DETAIL_TYPE
  >;
  keyword_movies: TMDB_METHOD_TYPE<
    {
      keyword_id: number;
      language?: string;
      page?: number;
      include_adult?: boolean;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;

  // ---- genres ----
  genre_movie_list: TMDB_METHOD_TYPE<
    { language?: string },
    { genres: import("./TMDB_GENRE_TYPE").TMDB_GENRE_TYPE[] }
  >;
  genre_tv_list: TMDB_METHOD_TYPE<
    { language?: string },
    { genres: import("./TMDB_GENRE_TYPE").TMDB_GENRE_TYPE[] }
  >;

  // ---- certifications ----
  certification_movie_list: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_CERTIFICATION_TYPE").TMDB_CERTIFICATION_LIST_TYPE
  >;
  certification_tv_list: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_CERTIFICATION_TYPE").TMDB_CERTIFICATION_LIST_TYPE
  >;

  // ---- configuration ----
  configuration: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_CONFIGURATION_TYPE").TMDB_CONFIGURATION_TYPE
  >;
  configuration_countries: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_CONFIGURATION_TYPE").TMDB_CONFIGURATION_COUNTRY_TYPE[]
  >;
  configuration_jobs: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_CONFIGURATION_TYPE").TMDB_CONFIGURATION_JOB_TYPE[]
  >;
  configuration_languages: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_CONFIGURATION_TYPE").TMDB_CONFIGURATION_LANGUAGE_TYPE[]
  >;
  configuration_primary_translations: TMDB_METHOD_TYPE<
    Record<string, never>,
    string[]
  >;
  configuration_timezones: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_CONFIGURATION_LIST_TYPES").TMDB_CONFIGURATION_TIMEZONE_TYPE
  >;

  // ---- watch providers ----
  watch_providers_movie: TMDB_METHOD_TYPE<
    { language?: string; watch_region?: string },
    import("./TMDB_WATCH_PROVIDER_TYPE").TMDB_WATCH_PROVIDER_LIST_TYPE
  >;
  watch_providers_regions: TMDB_METHOD_TYPE<
    { language?: string },
    import("./TMDB_WATCH_PROVIDER_TYPE").TMDB_WATCH_PROVIDER_REGIONS_TYPE
  >;
  watch_providers_tv: TMDB_METHOD_TYPE<
    { language?: string; watch_region?: string },
    import("./TMDB_WATCH_PROVIDER_TYPE").TMDB_WATCH_PROVIDER_LIST_TYPE
  >;

  // ---- reviews ----
  review: TMDB_METHOD_TYPE<
    { review_id: string },
    import("./TMDB_REVIEW_TYPE").TMDB_REVIEW_TYPE
  >;

  // ---- account (v3 — session_id required) ----
  account: TMDB_METHOD_TYPE<
    { account_id?: number; session_id?: string },
    import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_TYPE
  >;
  account_favorite_movies: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE
    >
  >;
  account_favorite_tv: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_FAVORITE_TV_TYPE
    >
  >;
  account_lists: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_LIST_TYPE
    >
  >;
  account_rated_movies: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_RATED_MOVIE_TYPE
    >
  >;
  account_rated_tv: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_RATED_TV_TYPE
    >
  >;
  account_rated_tv_episodes: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE
    >
  >;
  account_watchlist_movies: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE
    >
  >;
  account_watchlist_tv: TMDB_METHOD_TYPE<
    {
      account_id?: number;
      session_id?: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_WATCHLIST_TV_TYPE
    >
  >;

  // ---- account (v3 — write methods) ----
  add_favorite: TMDB_METHOD_TYPE<
    { account_id?: number; session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    {
      media_type: "movie" | "tv";
      media_id: number;
      favorite: boolean;
    }
  >;
  add_to_watchlist: TMDB_METHOD_TYPE<
    { account_id?: number; session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    {
      media_type: "movie" | "tv";
      media_id: number;
      watchlist: boolean;
    }
  >;

  // ---- authentication (v3 — full user flow + guest session) ----
  auth_create_guest_session: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_AUTH_TYPE").TMDB_AUTH_GUEST_SESSION_TYPE
  >;
  auth_create_request_token: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_AUTH_TYPE").TMDB_AUTH_TOKEN_TYPE
  >;
  auth_create_session: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_AUTH_TYPE").TMDB_AUTH_SESSION_TYPE,
    { request_token: string }
  >;
  auth_create_session_from_v4: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_AUTH_TYPE").TMDB_AUTH_SESSION_TYPE,
    { access_token: string }
  >;
  auth_validate_with_login: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_AUTH_TYPE").TMDB_AUTH_TOKEN_TYPE,
    {
      username: string;
      password: string;
      request_token: string;
    }
  >;
  auth_delete_session: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { session_id: string }
  >;

  // ---- guest session reads ----
  guest_session_rated_movies: TMDB_METHOD_TYPE<
    {
      guest_session_id: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_RATED_MOVIE_TYPE
    >
  >;
  guest_session_rated_tv: TMDB_METHOD_TYPE<
    {
      guest_session_id: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_RATED_TV_TYPE
    >
  >;
  guest_session_rated_tv_episodes: TMDB_METHOD_TYPE<
    {
      guest_session_id: string;
      language?: string;
      page?: number;
      sort_by?: string;
    },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE
    >
  >;

  // ---- lists (v3 — session_id required for write methods) ----
  list_details: TMDB_METHOD_TYPE<
    { list_id: number; language?: string },
    import("./TMDB_LIST_TYPE").TMDB_LIST_TYPE
  >;
  list_item_status: TMDB_METHOD_TYPE<
    { list_id: number; movie_id: number },
    import("./TMDB_LIST_TYPE").TMDB_LIST_ITEM_STATUS_TYPE
  >;
  list_create: TMDB_METHOD_TYPE<
    { session_id?: string },
    {
      status_code: number;
      status_message: string;
      success: boolean;
      list_id: number;
    },
    {
      name: string;
      description?: string;
      language?: string;
    }
  >;
  list_add_item: TMDB_METHOD_TYPE<
    { list_id: number; session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { media_id: number }
  >;
  list_remove_item: TMDB_METHOD_TYPE<
    { list_id: number; session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { media_id: number }
  >;
  list_clear: TMDB_METHOD_TYPE<
    { list_id: number; session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;
  list_delete: TMDB_METHOD_TYPE<
    { list_id: number; session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;

  // ---- ratings (v3 — session_id or guest_session_id) ----
  rate_movie: TMDB_METHOD_TYPE<
    { movie_id: number; session_id?: string; guest_session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { value: number }
  >;
  delete_movie_rating: TMDB_METHOD_TYPE<
    { movie_id: number; session_id?: string; guest_session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;
  rate_tv: TMDB_METHOD_TYPE<
    { tv_id: number; session_id?: string; guest_session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { value: number }
  >;
  delete_tv_rating: TMDB_METHOD_TYPE<
    { tv_id: number; session_id?: string; guest_session_id?: string },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;
  rate_episode: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      session_id?: string;
      guest_session_id?: string;
    },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { value: number }
  >;
  delete_episode_rating: TMDB_METHOD_TYPE<
    {
      tv_id: number;
      season_number: number;
      episode_number: number;
      session_id?: string;
      guest_session_id?: string;
    },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;
};

// =============================================================================
// v4 — modern REST API. Auth flow, account, lists. The v4
// methods mirror their v3 counterparts but use bearer-only
// auth (no `session_id` needed for account-scoped reads and
// writes — the v4 `access_token` is the credential).
// =============================================================================
export type TMDB_V4_CLIENT_TYPE = {
  // ---- auth (v4 flow) ----
  auth_create_request_token: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_V4_REQUEST_TOKEN_TYPE").TMDB_V4_REQUEST_TOKEN_TYPE,
    {
      redirect_to?: string;
    }
  >;
  auth_create_access_token: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_V4_ACCESS_TOKEN_TYPE").TMDB_V4_ACCESS_TOKEN_TYPE,
    {
      request_token: string;
    }
  >;
  auth_create_session: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_V4_SESSION_TYPE").TMDB_V4_SESSION_TYPE,
    {
      access_token: string;
    }
  >;
  auth_delete_session: TMDB_METHOD_TYPE<
    Record<string, never>,
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    {
      session_id: string;
    }
  >;

  // ---- account (v4 — bearer auth) ----
  account: TMDB_METHOD_TYPE<
    { account_id?: number },
    import("./TMDB_V4_ACCOUNT_TYPE").TMDB_V4_ACCOUNT_TYPE
  >;
  account_favorite_movies: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number; sort_by?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE
    >
  >;
  account_favorite_tv: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number; sort_by?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_FAVORITE_TV_TYPE
    >
  >;
  account_lists: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_LIST_TYPE
    >
  >;
  account_movie_recommendations: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_MOVIE_LISTING_TYPE
    >
  >;
  account_tv_recommendations: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_MOVIE_LISTING_TYPE").TMDB_TV_LISTING_TYPE
    >
  >;
  account_watchlist_movies: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number; sort_by?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE
    >
  >;
  account_watchlist_tv: TMDB_METHOD_TYPE<
    { account_id?: number; language?: string; page?: number; sort_by?: string },
    import("./TMDB_PAGINATED_TYPE").TMDB_PAGINATED_TYPE<
      import("./TMDB_ACCOUNT_TYPE").TMDB_ACCOUNT_WATCHLIST_TV_TYPE
    >
  >;
  add_favorite: TMDB_METHOD_TYPE<
    { account_id?: number },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    {
      media_type: "movie" | "tv";
      media_id: number;
      favorite: boolean;
    }
  >;
  add_to_watchlist: TMDB_METHOD_TYPE<
    { account_id?: number },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    {
      media_type: "movie" | "tv";
      media_id: number;
      watchlist: boolean;
    }
  >;

  // ---- lists (v4 — bearer auth) ----
  list_details: TMDB_METHOD_TYPE<
    { list_id: number; language?: string; page?: number },
    import("./TMDB_LIST_TYPE").TMDB_LIST_TYPE
  >;
  list_create: TMDB_METHOD_TYPE<
    Record<string, never>,
    {
      status_code: number;
      status_message: string;
      success: boolean;
      list_id: number;
    },
    {
      name: string;
      description?: string;
      language?: string;
      public?: boolean;
    }
  >;
  list_add_item: TMDB_METHOD_TYPE<
    { list_id: number },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { media_id: number }
  >;
  list_remove_item: TMDB_METHOD_TYPE<
    { list_id: number },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE,
    { media_id: number }
  >;
  list_clear: TMDB_METHOD_TYPE<
    { list_id: number },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;
  list_delete: TMDB_METHOD_TYPE<
    { list_id: number },
    import("./TMDB_STATUS_RESPONSE_TYPE").TMDB_STATUS_RESPONSE_TYPE
  >;
};

// The reusable TMDB client. Built once via
// `client_tmdb(config)`, then used to call any
// v3 / v4 endpoint with full type safety.
export type TMDB_CLIENT_TYPE = {
  v3: TMDB_V3_CLIENT_TYPE;
  v4: TMDB_V4_CLIENT_TYPE;
  // Build a full image URL from a TMDB `poster_path` /
  // `backdrop_path`. Pure URL composition — no network call.
  // Centralised so the size conventions stay in sync with
  // whatever the backend caches.
  image_url: (path: string, kind: TMDB_IMAGE_KIND_TYPE) => string;
};

// =============================================================================
