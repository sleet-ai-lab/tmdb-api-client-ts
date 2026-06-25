// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_ACCOUNT_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_ACCOUNT_TYPE";
import {
  TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE_Z_CONST,
  TMDB_ACCOUNT_FAVORITE_TV_TYPE_Z_CONST,
  TMDB_ACCOUNT_LIST_TYPE_Z_CONST,
  TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST,
  TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST,
  TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST,
  TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE_Z_CONST,
  TMDB_ACCOUNT_WATCHLIST_TV_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_ACCOUNT_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_STATUS_RESPONSE_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_STATUS_RESPONSE_TYPE";
import { resolve_v3_account_auth_fun } from "../resolve_v3_account_auth_fun";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_ACCOUNT_TYPE } from "../../type/TMDB_ACCOUNT_TYPE";
import type {
  TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE,
  TMDB_ACCOUNT_FAVORITE_TV_TYPE,
  TMDB_ACCOUNT_LIST_TYPE,
  TMDB_ACCOUNT_RATED_MOVIE_TYPE,
  TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE,
  TMDB_ACCOUNT_RATED_TV_TYPE,
  TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE,
  TMDB_ACCOUNT_WATCHLIST_TV_TYPE,
} from "../../type/TMDB_ACCOUNT_TYPE";
import type { TMDB_BODY_TYPE } from "../../type/TMDB_REQUEST_OPTS_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../../type/TMDB_STATUS_RESPONSE_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local zod schema for the favorite / watchlist write body
// discriminator — the write endpoints accept a body of shape
// `{ media_type, media_id, favorite|watchlist }`.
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

// =============================================================================

// Build the v3 account namespace — every `/account/{id}/*`
// endpoint. Each method needs an `account_id` (path) and a
// `session_id` (query); both can be passed inline or fall back
// to the factory-level credentials (`sessionId` / `accountId`
// on `client_tmdb`).
//
// Reads (lists, favorites, watchlists, ratings) are GETs;
// the write methods (`add_favorite`, `add_to_watchlist`)
// POST to the same resource and toggle the flag.
export const build_account_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "account"
  | "account_favorite_movies"
  | "account_favorite_tv"
  | "account_lists"
  | "account_rated_movies"
  | "account_rated_tv"
  | "account_rated_tv_episodes"
  | "account_watchlist_movies"
  | "account_watchlist_tv"
  | "add_favorite"
  | "add_to_watchlist"
> => {
  return {
    account: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<TMDB_ACCOUNT_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT,
        { account_id },
        { query: { session_id } },
        TMDB_ACCOUNT_TYPE_Z_CONST,
      );
    },
    account_favorite_movies: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_FAVORITE_MOVIE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_FAVORITE_MOVIES,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST),
      );
    },
    account_favorite_tv: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_FAVORITE_TV_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_FAVORITE_TV,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST),
      );
    },
    account_lists: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_LIST_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_LISTS,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_LIST_TYPE_Z_CONST),
      );
    },
    account_rated_movies: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_RATED_MOVIE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_RATED_MOVIES,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST),
      );
    },
    account_rated_tv: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_RATED_TV_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_RATED_TV,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST),
      );
    },
    account_rated_tv_episodes: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_RATED_TV_EPISODES,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST),
      );
    },
    account_watchlist_movies: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_WATCHLIST_MOVIE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_WATCHLIST_MOVIES,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST),
      );
    },
    account_watchlist_tv: async (params) => {
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_WATCHLIST_TV_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_WATCHLIST_TV,
        { account_id },
        {
          query: {
            session_id,
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST),
      );
    },
    add_favorite: async (params, body) => {
      // Validate the body shape at the type level so the
      // runtime POST body matches the documented wire shape.
      Z_FAVORITE_BODY.parse(body);
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_FAVORITE,
        { account_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
          query: { session_id },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    add_to_watchlist: async (params, body) => {
      Z_WATCHLIST_BODY.parse(body);
      const { account_id, session_id } = resolve_v3_account_auth_fun(
        params,
        deps,
      );
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.ACCOUNT_WATCHLIST,
        { account_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
          query: { session_id },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================