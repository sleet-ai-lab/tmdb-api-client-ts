// =============================================================================

// TMDB endpoint path templates, grouped by API version.
//
// Path segments wrapped in `{name}` are placeholders. The client
// factory substitutes them with `encodeURIComponent(params[name])` at
// call time; everything else is literal.
//
// Keeping paths here (rather than inlined in the client) means the
// set of supported endpoints is greppable from a single file, and
// deprecating an endpoint is a one-line change.
//
// The grouping mirrors TMDB's own URL hierarchy
// (https://developer.themoviedb.org/reference):
//   account / auth / certifications / collections / companies /
//   configuration / credits / discover / find / genres /
//   guest_session / keywords / lists / movies / networks /
//   people / reviews / search / trending / tv / watch_providers
export const TMDB_ENDPOINTS_V3 = {
  // ---- account (user-scoped reads + writes; require session_id) ----
  ACCOUNT: "/account/{account_id}",
  ACCOUNT_FAVORITE: "/account/{account_id}/favorite",
  ACCOUNT_FAVORITE_MOVIES: "/account/{account_id}/favorite/movies",
  ACCOUNT_FAVORITE_TV: "/account/{account_id}/favorite/tv",
  ACCOUNT_LISTS: "/account/{account_id}/lists",
  ACCOUNT_RATED_MOVIES: "/account/{account_id}/rated/movies",
  ACCOUNT_RATED_TV: "/account/{account_id}/rated/tv",
  ACCOUNT_RATED_TV_EPISODES: "/account/{account_id}/rated/tv/episodes",
  ACCOUNT_WATCHLIST: "/account/{account_id}/watchlist",
  ACCOUNT_WATCHLIST_MOVIES: "/account/{account_id}/watchlist/movies",
  ACCOUNT_WATCHLIST_TV: "/account/{account_id}/watchlist/tv",

  // ---- authentication (3-step + guest session flow) ----
  AUTH_GUEST_SESSION_NEW: "/authentication/guest_session/new",
  AUTH_SESSION_NEW: "/authentication/session/new",
  AUTH_SESSION_CONVERT_V4: "/authentication/session/convert/4",
  AUTH_TOKEN_NEW: "/authentication/token/new",
  AUTH_TOKEN_VALIDATE_WITH_LOGIN:
    "/authentication/token/validate_with_login",
  AUTH_SESSION: "/authentication/session",

  // ---- certifications ----
  CERTIFICATION_MOVIE_LIST: "/certification/movie/list",
  CERTIFICATION_TV_LIST: "/certification/tv/list",

  // ---- changes ----
  MOVIE_CHANGES: "/movie/changes",
  PERSON_CHANGES: "/person/changes",
  TV_CHANGES: "/tv/changes",
  TV_EPISODE_CHANGES: "/tv/episode/{episode_id}/changes",
  TV_SEASON_CHANGES: "/tv/season/{season_id}/changes",

  // ---- collections ----
  COLLECTION_DETAILS: "/collection/{collection_id}",
  COLLECTION_IMAGES: "/collection/{collection_id}/images",
  COLLECTION_TRANSLATIONS: "/collection/{collection_id}/translations",

  // ---- companies ----
  COMPANY_DETAILS: "/company/{company_id}",
  COMPANY_ALTERNATIVE_NAMES: "/company/{company_id}/alternative_names",
  COMPANY_IMAGES: "/company/{company_id}/images",

  // ---- configuration ----
  CONFIGURATION: "/configuration",
  CONFIGURATION_COUNTRIES: "/configuration/countries",
  CONFIGURATION_JOBS: "/configuration/jobs",
  CONFIGURATION_LANGUAGES: "/configuration/languages",
  CONFIGURATION_PRIMARY_TRANSLATIONS: "/configuration/primary_translations",
  CONFIGURATION_TIMEZONES: "/configuration/timezones",

  // ---- credits ----
  CREDIT_DETAILS: "/credit/{credit_id}",

  // ---- discover ----
  DISCOVER_MOVIE: "/discover/movie",
  DISCOVER_TV: "/discover/tv",

  // ---- find (external id → tmdb record) ----
  FIND: "/find/{external_id}",

  // ---- genres ----
  GENRE_MOVIE_LIST: "/genre/movie/list",
  GENRE_TV_LIST: "/genre/tv/list",

  // ---- guest session (rate-only reads; require guest_session_id) ----
  GUEST_SESSION_RATED_MOVIES: "/guest_session/{guest_session_id}/rated/movies",
  GUEST_SESSION_RATED_TV: "/guest_session/{guest_session_id}/rated/tv",
  GUEST_SESSION_RATED_TV_EPISODES:
    "/guest_session/{guest_session_id}/rated/tv/episodes",

  // ---- keywords ----
  KEYWORD_DETAILS: "/keyword/{keyword_id}",
  KEYWORD_MOVIES: "/keyword/{keyword_id}/movies",

  // ---- lists (CRUD; create / add / remove / clear / delete) ----
  LIST: "/list",
  LIST_DETAILS: "/list/{list_id}",
  LIST_ADD_ITEM: "/list/{list_id}/add_item",
  LIST_CLEAR: "/list/{list_id}/clear",
  LIST_ITEM_STATUS: "/list/{list_id}/item_status",
  LIST_REMOVE_ITEM: "/list/{list_id}/remove_item",

  // ---- movies ----
  MOVIE_LATEST: "/movie/latest",
  MOVIE_NOW_PLAYING: "/movie/now_playing",
  MOVIE_POPULAR: "/movie/popular",
  MOVIE_TOP_RATED: "/movie/top_rated",
  MOVIE_UPCOMING: "/movie/upcoming",
  MOVIE_DETAILS: "/movie/{movie_id}",
  MOVIE_ACCOUNT_STATES: "/movie/{movie_id}/account_states",
  MOVIE_ALTERNATIVE_TITLES: "/movie/{movie_id}/alternative_titles",
  MOVIE_CHANGES_BY_ID: "/movie/{movie_id}/changes",
  MOVIE_CREDITS: "/movie/{movie_id}/credits",
  MOVIE_EXTERNAL_IDS: "/movie/{movie_id}/external_ids",
  MOVIE_IMAGES: "/movie/{movie_id}/images",
  MOVIE_KEYWORDS: "/movie/{movie_id}/keywords",
  MOVIE_LISTS: "/movie/{movie_id}/lists",
  MOVIE_RATING: "/movie/{movie_id}/rating",
  MOVIE_RECOMMENDATIONS: "/movie/{movie_id}/recommendations",
  MOVIE_RELEASE_DATES: "/movie/{movie_id}/release_dates",
  MOVIE_REVIEWS: "/movie/{movie_id}/reviews",
  MOVIE_SIMILAR: "/movie/{movie_id}/similar",
  MOVIE_TRANSLATIONS: "/movie/{movie_id}/translations",
  MOVIE_VIDEOS: "/movie/{movie_id}/videos",
  MOVIE_WATCH_PROVIDERS: "/movie/{movie_id}/watch/providers",

  // ---- networks ----
  NETWORK_DETAILS: "/network/{network_id}",
  NETWORK_ALTERNATIVE_NAMES: "/network/{network_id}/alternative_names",
  NETWORK_IMAGES: "/network/{network_id}/images",

  // ---- people ----
  PERSON_LATEST: "/person/latest",
  PERSON_POPULAR: "/person/popular",
  PERSON_DETAILS: "/person/{person_id}",
  PERSON_CHANGES_BY_ID: "/person/{person_id}/changes",
  PERSON_COMBINED_CREDITS: "/person/{person_id}/combined_credits",
  PERSON_EXTERNAL_IDS: "/person/{person_id}/external_ids",
  PERSON_IMAGES: "/person/{person_id}/images",
  PERSON_MOVIE_CREDITS: "/person/{person_id}/movie_credits",
  PERSON_TAGGED_IMAGES: "/person/{person_id}/tagged_images",
  PERSON_TRANSLATIONS: "/person/{person_id}/translations",
  PERSON_TV_CREDITS: "/person/{person_id}/tv_credits",

  // ---- reviews ----
  REVIEW_DETAILS: "/review/{review_id}",

  // ---- search ----
  SEARCH_COLLECTION: "/search/collection",
  SEARCH_COMPANY: "/search/company",
  SEARCH_KEYWORD: "/search/keyword",
  SEARCH_MOVIE: "/search/movie",
  SEARCH_MULTI: "/search/multi",
  SEARCH_PERSON: "/search/person",
  SEARCH_TV: "/search/tv",

  // ---- trending ----
  TRENDING_ALL: "/trending/all/{time_window}",
  TRENDING_MOVIE: "/trending/movie/{time_window}",
  TRENDING_PERSON: "/trending/person/{time_window}",
  TRENDING_TV: "/trending/tv/{time_window}",

  // ---- tv ----
  TV_LATEST: "/tv/latest",
  TV_AIRING_TODAY: "/tv/airing_today",
  TV_ON_THE_AIR: "/tv/on_the_air",
  TV_POPULAR: "/tv/popular",
  TV_TOP_RATED: "/tv/top_rated",
  TV_DETAILS: "/tv/{tv_id}",
  TV_ACCOUNT_STATES: "/tv/{tv_id}/account_states",
  TV_AGGREGATE_CREDITS: "/tv/{tv_id}/aggregate_credits",
  TV_ALTERNATIVE_TITLES: "/tv/{tv_id}/alternative_titles",
  TV_CHANGES_BY_ID: "/tv/{tv_id}/changes",
  TV_CONTENT_RATINGS: "/tv/{tv_id}/content_ratings",
  TV_CREDITS: "/tv/{tv_id}/credits",
  TV_EPISODE_GROUPS: "/tv/{tv_id}/episode_groups",
  TV_EPISODE_GROUP: "/tv/episode_group/{tv_episode_group_id}",
  TV_EXTERNAL_IDS: "/tv/{tv_id}/external_ids",
  TV_IMAGES: "/tv/{tv_id}/images",
  TV_KEYWORDS: "/tv/{tv_id}/keywords",
  TV_LISTS: "/tv/{tv_id}/lists",
  TV_RATING: "/tv/{tv_id}/rating",
  TV_RECOMMENDATIONS: "/tv/{tv_id}/recommendations",
  TV_REVIEWS: "/tv/{tv_id}/reviews",
  TV_SCREENED_THEATRICALLY: "/tv/{tv_id}/screened_theatrically",
  TV_SIMILAR: "/tv/{tv_id}/similar",
  TV_TRANSLATIONS: "/tv/{tv_id}/translations",
  TV_VIDEOS: "/tv/{tv_id}/videos",
  TV_WATCH_PROVIDERS: "/tv/{tv_id}/watch/providers",
  TV_SEASON: "/tv/{tv_id}/season/{season_number}",
  TV_SEASON_ACCOUNT_STATES:
    "/tv/{tv_id}/season/{season_number}/account_states",
  TV_SEASON_AGGREGATE_CREDITS:
    "/tv/{tv_id}/season/{season_number}/aggregate_credits",
  TV_SEASON_CREDITS: "/tv/{tv_id}/season/{season_number}/credits",
  TV_SEASON_EXTERNAL_IDS:
    "/tv/{tv_id}/season/{season_number}/external_ids",
  TV_SEASON_IMAGES: "/tv/{tv_id}/season/{season_number}/images",
  TV_SEASON_TRANSLATIONS:
    "/tv/{tv_id}/season/{season_number}/translations",
  TV_SEASON_VIDEOS: "/tv/{tv_id}/season/{season_number}/videos",
  TV_SEASON_WATCH_PROVIDERS:
    "/tv/{tv_id}/season/{season_number}/watch/providers",
  TV_SEASON_EPISODE: "/tv/{tv_id}/season/{season_number}/episode/{episode_number}",
  TV_SEASON_EPISODE_ACCOUNT_STATES:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/account_states",
  TV_SEASON_EPISODE_CREDITS:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/credits",
  TV_SEASON_EPISODE_EXTERNAL_IDS:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/external_ids",
  TV_SEASON_EPISODE_IMAGES:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/images",
  TV_SEASON_EPISODE_RATING:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/rating",
  TV_SEASON_EPISODE_TRANSLATIONS:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/translations",
  TV_SEASON_EPISODE_VIDEOS:
    "/tv/{tv_id}/season/{season_number}/episode/{episode_number}/videos",

  // ---- watch providers ----
  WATCH_PROVIDERS_MOVIE: "/watch/providers/movie",
  WATCH_PROVIDERS_REGIONS: "/watch/providers/regions",
  WATCH_PROVIDERS_TV: "/watch/providers/tv",
} as const;

// TMDB v4 endpoint templates. v4 is the modern REST API — auth
// flows, account, and lists. The endpoint set overlaps with v3
// (e.g. account, lists) but uses the v4 host and bearer-only
// auth, so it's tracked separately.
export const TMDB_ENDPOINTS_V4 = {
  // ---- account (v4 — bearer auth, no session_id needed) ----
  ACCOUNT: "/account/{account_id}",
  ACCOUNT_FAVORITE: "/account/{account_id}/favorite",
  ACCOUNT_FAVORITE_MOVIES: "/account/{account_id}/favorite/movies",
  ACCOUNT_FAVORITE_TV: "/account/{account_id}/favorite/tv",
  ACCOUNT_LISTS: "/account/{account_id}/lists",
  ACCOUNT_MOVIE_RECOMMENDATIONS: "/account/{account_id}/movie/recommendations",
  ACCOUNT_TV_RECOMMENDATIONS: "/account/{account_id}/tv/recommendations",
  ACCOUNT_WATCHLIST: "/account/{account_id}/watchlist",
  ACCOUNT_WATCHLIST_MOVIES: "/account/{account_id}/watchlist/movies",
  ACCOUNT_WATCHLIST_TV: "/account/{account_id}/watchlist/tv",

  // ---- auth (v4 user-flow: request_token → access_token → session) ----
  AUTH_REQUEST_TOKEN: "/auth/request_token",
  AUTH_ACCESS_TOKEN: "/auth/access_token",
  AUTH_SESSION: "/auth/session",

  // ---- lists (v4 — bearer auth) ----
  LIST: "/list",
  LIST_DETAILS: "/list/{list_id}",
  LIST_ADD_ITEM: "/list/{list_id}/add_item",
  LIST_CLEAR: "/list/{list_id}/clear",
  LIST_REMOVE_ITEM: "/list/{list_id}/remove_item",
} as const;

// =============================================================================
