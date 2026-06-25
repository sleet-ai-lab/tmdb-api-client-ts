// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_AUTH_GUEST_SESSION_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_AUTH_TYPE";
import { TMDB_AUTH_SESSION_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_AUTH_TYPE";
import { TMDB_AUTH_TOKEN_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_AUTH_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import {
  TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST,
  TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST,
  TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST,
} from "../../zod/ZOD_TMDB_ACCOUNT_TYPE";
import { TMDB_STATUS_RESPONSE_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_STATUS_RESPONSE_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_AUTH_GUEST_SESSION_TYPE } from "../../type/TMDB_AUTH_TYPE";
import type { TMDB_AUTH_SESSION_TYPE } from "../../type/TMDB_AUTH_TYPE";
import type { TMDB_AUTH_TOKEN_TYPE } from "../../type/TMDB_AUTH_TYPE";
import type {
  TMDB_ACCOUNT_RATED_MOVIE_TYPE,
  TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE,
  TMDB_ACCOUNT_RATED_TV_TYPE,
} from "../../type/TMDB_ACCOUNT_TYPE";
import type { TMDB_BODY_TYPE } from "../../type/TMDB_REQUEST_OPTS_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../../type/TMDB_STATUS_RESPONSE_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local zod schemas for the auth body shapes.
// =============================================================================

const Z_REQUEST_TOKEN_BODY = z.object({
  request_token: z.string(),
});

const Z_V4_TO_V3_BODY = z.object({
  access_token: z.string(),
});

const Z_VALIDATE_WITH_LOGIN_BODY = z.object({
  username: z.string(),
  password: z.string(),
  request_token: z.string(),
});

const Z_DELETE_SESSION_BODY = z.object({
  session_id: z.string(),
});

// =============================================================================

// Build the v3 authentication namespace — the v3 user-auth
// flow and guest session flow.
//
// User flow: `auth_create_request_token` →
// `auth_validate_with_login` (if user has no existing
// approval; the alternative is the browser approval flow
// at https://www.themoviedb.org/authenticate/{token}) →
// `auth_create_session` → use the returned `session_id` to
// call the user-scoped account / list / rating endpoints.
//
// Guest flow: `auth_create_guest_session` returns a
// limited-permission `guest_session_id` that can only be
// used to rate titles.
//
// `auth_create_session_from_v4` is the v4 → v3 bridge:
// exchange a v4 `access_token` for a v3 `session_id`.
//
// `auth_delete_session` invalidates a v3 session.
export const build_authentication_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "auth_create_guest_session"
  | "auth_create_request_token"
  | "auth_create_session"
  | "auth_create_session_from_v4"
  | "auth_validate_with_login"
  | "auth_delete_session"
> => {
  return {
    auth_create_guest_session: async () => {
      return tmdb_request_fun<TMDB_AUTH_GUEST_SESSION_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.AUTH_GUEST_SESSION_NEW,
        {},
        {},
        TMDB_AUTH_GUEST_SESSION_TYPE_Z_CONST,
      );
    },
    auth_create_request_token: async () => {
      return tmdb_request_fun<TMDB_AUTH_TOKEN_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.AUTH_TOKEN_NEW,
        {},
        {},
        TMDB_AUTH_TOKEN_TYPE_Z_CONST,
      );
    },
    auth_create_session: async (body) => {
      Z_REQUEST_TOKEN_BODY.parse(body);
      return tmdb_request_fun<TMDB_AUTH_SESSION_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.AUTH_SESSION_NEW,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_AUTH_SESSION_TYPE_Z_CONST,
      );
    },
    auth_create_session_from_v4: async (body) => {
      Z_V4_TO_V3_BODY.parse(body);
      return tmdb_request_fun<TMDB_AUTH_SESSION_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.AUTH_SESSION_CONVERT_V4,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_AUTH_SESSION_TYPE_Z_CONST,
      );
    },
    auth_validate_with_login: async (body) => {
      Z_VALIDATE_WITH_LOGIN_BODY.parse(body);
      return tmdb_request_fun<TMDB_AUTH_TOKEN_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.AUTH_TOKEN_VALIDATE_WITH_LOGIN,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_AUTH_TOKEN_TYPE_Z_CONST,
      );
    },
    auth_delete_session: async (body) => {
      Z_DELETE_SESSION_BODY.parse(body);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.AUTH_SESSION,
        {},
        {
          method: "DELETE",
          body: body as TMDB_BODY_TYPE,
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
// Guest session reads — the read endpoints exposed to a
// guest session. They mirror the account-level rated-* reads
// but use `guest_session_id` instead of `account_id` /
// `session_id`.
// =============================================================================

export const build_guest_session_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  "guest_session_rated_movies" | "guest_session_rated_tv" | "guest_session_rated_tv_episodes"
> => {
  return {
    guest_session_rated_movies: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_RATED_MOVIE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.GUEST_SESSION_RATED_MOVIES,
        { guest_session_id: params.guest_session_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_MOVIE_TYPE_Z_CONST),
      );
    },
    guest_session_rated_tv: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_RATED_TV_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.GUEST_SESSION_RATED_TV,
        { guest_session_id: params.guest_session_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_TV_TYPE_Z_CONST),
      );
    },
    guest_session_rated_tv_episodes: async (params) => {
      return tmdb_request_fun<
        TMDB_PAGINATED_TYPE<TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE>
      >(
        deps,
        TMDB_ENDPOINTS_V3.GUEST_SESSION_RATED_TV_EPISODES,
        { guest_session_id: params.guest_session_id },
        {
          query: {
            language: params.language,
            page: params.page,
            sort_by: params.sort_by,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_ACCOUNT_RATED_TV_EPISODE_TYPE_Z_CONST),
      );
    },
  };
};

// =============================================================================
