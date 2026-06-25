// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V4 } from "../../lib/tmdb_ENDPOINTS_CONST";
import {
  TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE_Z_CONST,
  TMDB_ACCOUNT_FAVORITE_TV_TYPE_Z_CONST,
  TMDB_ACCOUNT_LIST_TYPE_Z_CONST,
  TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE_Z_CONST,
  TMDB_ACCOUNT_WATCHLIST_TV_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_ACCOUNT_TYPE";
import { TMDB_LIST_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_LIST_TYPE";
import { TMDB_MOVIE_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_STATUS_RESPONSE_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_STATUS_RESPONSE_TYPE";
import { TMDB_TV_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import { TMDB_V4_ACCESS_TOKEN_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_V4_ACCESS_TOKEN_TYPE";
import { TMDB_V4_ACCOUNT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_V4_ACCOUNT_TYPE";
import { TMDB_V4_REQUEST_TOKEN_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_V4_REQUEST_TOKEN_TYPE";
import { TMDB_V4_SESSION_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_V4_SESSION_TYPE";
import { resolve_v4_account_id_fun } from "../resolve_v4_account_id_fun";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type {
  TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE,
  TMDB_ACCOUNT_FAVORITE_TV_TYPE,
  TMDB_ACCOUNT_LIST_TYPE,
  TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE,
  TMDB_ACCOUNT_WATCHLIST_TV_TYPE,
} from "../../type/TMDB_ACCOUNT_TYPE";
import type { TMDB_BODY_TYPE } from "../../type/TMDB_REQUEST_OPTS_TYPE";
import type { TMDB_LIST_TYPE } from "../../type/TMDB_LIST_TYPE";
import type { TMDB_MOVIE_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../../type/TMDB_STATUS_RESPONSE_TYPE";
import type { TMDB_TV_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_V4_ACCESS_TOKEN_TYPE } from "../../type/TMDB_V4_ACCESS_TOKEN_TYPE";
import type { TMDB_V4_ACCOUNT_TYPE } from "../../type/TMDB_V4_ACCOUNT_TYPE";
import type { TMDB_V4_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";
import type { TMDB_V4_REQUEST_TOKEN_TYPE } from "../../type/TMDB_V4_REQUEST_TOKEN_TYPE";
import type { TMDB_V4_SESSION_TYPE } from "../../type/TMDB_V4_SESSION_TYPE";

// =============================================================================
// Local body / response zod schemas for the v4 write
// endpoints. Each write body is validated at the type
// boundary so a runtime call with a malformed body throws
// before hitting the network.
// =============================================================================

const Z_FAVORITE_BODY = z.object({
  media_type: z.union([z.literal("movie"), z.literal("tv")]),
  media_id: z.number(),
  favorite: z.boolean(),
});

const Z_WATCHLIST_BODY = z.object({
  media_type: z.union([z.literal("movie"), z.literal("tv")]),
  media_id: z.number(),
  watchlist: z.boolean(),
});

const Z_LIST_ITEM_BODY = z.object({
  media_id: z.number(),
});

const Z_LIST_CREATE_BODY = z.object({
  name: z.string(),
  description: z.string().optional(),
  language: z.string().optional(),
  public: z.boolean().optional(),
});

const Z_LIST_CREATE_RESPONSE = z.object({
  status_code: z.number(),
  status_message: z.string(),
  success: z.boolean(),
  list_id: z.number(),
}) satisfies z.ZodType<{
  status_code: number;
  status_message: string;
  success: boolean;
  list_id: number;
}>;

const Z_ACCESS_TOKEN_BODY = z.object({
  request_token: z.string(),
});

const Z_SESSION_FROM_ACCESS_TOKEN_BODY = z.object({
  access_token: z.string(),
});

const Z_DELETE_SESSION_BODY = z.object({
  session_id: z.string(),
});

const Z_REQUEST_TOKEN_BODY = z.object({
  redirect_to: z.string().optional(),
});

// =============================================================================

// Build the v4 namespace — modern REST API for the user
// auth flow, account, and lists. v4 uses bearer-only auth
// (the v4 `access_token`); the v3-style `session_id` is not
// needed for these endpoints.
//
// `v4.auth_create_request_token` returns a request token the
// user approves via the browser flow at
// https://www.themoviedb.org/authenticate/{request_token}.
// `v4.auth_create_access_token` exchanges the approved
// request token for a v4 access token. `v4.auth_create_session`
// exchanges the access token for a long-lived session_id
// usable against v3 account / list / rating endpoints.
//
// `account_id` flows into the URL path; it can be passed
// inline on each call or fall back to the factory-level
// `accountId` on `client_tmdb`. The bearer credential
// (user-access token, write scope) flows through `deps`
// from `client_tmdb({ userAccessToken })`.
export const build_v4_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V4_CLIENT_TYPE,
  | "auth_create_request_token"
  | "auth_create_access_token"
  | "auth_create_session"
  | "auth_delete_session"
  | "account"
  | "account_favorite_movies"
  | "account_favorite_tv"
  | "account_lists"
  | "account_movie_recommendations"
  | "account_tv_recommendations"
  | "account_watchlist_movies"
  | "account_watchlist_tv"
  | "add_favorite"
  | "add_to_watchlist"
  | "list_details"
  | "list_create"
  | "list_add_item"
  | "list_remove_item"
  | "list_clear"
  | "list_delete"
> => {
  return {
    auth_create_request_token: async (body) => {
      if (body) Z_REQUEST_TOKEN_BODY.parse(body);
      return tmdb_request_fun<TMDB_V4_REQUEST_TOKEN_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.AUTH_REQUEST_TOKEN,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_V4_REQUEST_TOKEN_TYPE_Z_CONST,
      );
    },
    auth_create_access_token: async (body) => {
      Z_ACCESS_TOKEN_BODY.parse(body);
      return tmdb_request_fun<TMDB_V4_ACCESS_TOKEN_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.AUTH_ACCESS_TOKEN,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_V4_ACCESS_TOKEN_TYPE_Z_CONST,
      );
    },
    auth_create_session: async (body) => {
      Z_SESSION_FROM_ACCESS_TOKEN_BODY.parse(body);
      return tmdb_request_fun<TMDB_V4_SESSION_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.AUTH_SESSION,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_V4_SESSION_TYPE_Z_CONST,
      );
    },
    auth_delete_session: async (body) => {
      Z_DELETE_SESSION_BODY.parse(body);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.AUTH_SESSION,
        {},
        {
          method: "DELETE",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    account: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<TMDB_V4_ACCOUNT_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT,
        { account_id },
        {},
        TMDB_V4_ACCOUNT_TYPE_Z_CONST,
      );
    },
    account_favorite_movies: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_FAVORITE_MOVIES,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE_Z_CONST),
      );
    },
    account_favorite_tv: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_FAVORITE_TV_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_FAVORITE_TV,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_FAVORITE_TV_TYPE_Z_CONST),
      );
    },
    account_lists: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_LIST_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_LISTS,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_LIST_TYPE_Z_CONST),
      );
    },
    account_movie_recommendations: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_MOVIE_RECOMMENDATIONS,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    account_tv_recommendations: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_TV_RECOMMENDATIONS,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
    account_watchlist_movies: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_WATCHLIST_MOVIES,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE_Z_CONST),
      );
    },
    account_watchlist_tv: async (params) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_WATCHLIST_TV_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_WATCHLIST_TV,
        { account_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_WATCHLIST_TV_TYPE_Z_CONST),
      );
    },
    add_favorite: async (params, body) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      Z_FAVORITE_BODY.parse(body);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_FAVORITE,
        { account_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    add_to_watchlist: async (params, body) => {
      const account_id = resolve_v4_account_id_fun(params, deps);
      Z_WATCHLIST_BODY.parse(body);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.ACCOUNT_WATCHLIST,
        { account_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_details: async (params) => {
      return tmdb_request_fun<TMDB_LIST_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.LIST_DETAILS,
        { list_id: params.list_id },
        { query: { language: params.language, page: params.page } },
        TMDB_LIST_TYPE_Z_CONST,
      );
    },
    list_create: async (body) => {
      Z_LIST_CREATE_BODY.parse(body);
      return tmdb_request_fun<{
        status_code: number;
        status_message: string;
        success: boolean;
        list_id: number;
      }>(
        deps,
        TMDB_ENDPOINTS_V4.LIST,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        Z_LIST_CREATE_RESPONSE,
      );
    },
    list_add_item: async (params, body) => {
      Z_LIST_ITEM_BODY.parse(body);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.LIST_ADD_ITEM,
        { list_id: params.list_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_remove_item: async (params, body) => {
      Z_LIST_ITEM_BODY.parse(body);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.LIST_REMOVE_ITEM,
        { list_id: params.list_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_clear: async (params) => {
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.LIST_CLEAR,
        { list_id: params.list_id },
        { method: "POST" },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_delete: async (params) => {
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V4.LIST_DETAILS,
        { list_id: params.list_id },
        { method: "DELETE" },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
