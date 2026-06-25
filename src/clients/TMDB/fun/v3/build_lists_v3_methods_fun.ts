// =============================================================================

import { z } from "zod";
import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_LIST_ITEM_STATUS_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_LIST_TYPE";
import { TMDB_LIST_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_LIST_TYPE";
import { TMDB_STATUS_RESPONSE_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_STATUS_RESPONSE_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_BODY_TYPE } from "../../type/TMDB_REQUEST_OPTS_TYPE";
import type { TMDB_LIST_ITEM_STATUS_TYPE } from "../../type/TMDB_LIST_TYPE";
import type { TMDB_LIST_TYPE } from "../../type/TMDB_LIST_TYPE";
import type { TMDB_STATUS_RESPONSE_TYPE } from "../../type/TMDB_STATUS_RESPONSE_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================
// Local zod schemas for the list write body shapes.
// =============================================================================

const Z_LIST_ITEM_BODY = z.object({
  media_id: z.number(),
});

const Z_LIST_CREATE_BODY = z.object({
  name: z.string(),
  description: z.string().optional(),
  language: z.string().optional(),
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

// =============================================================================

// Resolve a `session_id` for v3 list writes — falls back to
// the factory-level `sessionId` on `client_tmdb`. v3 list
// endpoints don't take an `account_id` (the owner is implicit
// in the session), so this is narrower than the account
// resolver.
const resolve_list_session_id_fun = (
  params: { session_id?: string },
  deps: TMDB_REQUEST_DEPS_TYPE,
): string => {
  const session_id = params.session_id ?? deps.session_id;
  if (!session_id) {
    throw new Error(
      "TMDB v3 list write requires session_id — pass it inline or set client_tmdb({ sessionId })",
    );
  }
  return session_id;
};

// =============================================================================

// Build the v3 lists namespace — every `/list/*` endpoint.
// Reads (`list_details`, `list_item_status`) don't need a
// `session_id`. Writes (create, add / remove / clear,
// delete) all require a `session_id` (inline or factory-level)
// and use POST / DELETE on the corresponding endpoint.
//
// `list_create` returns a `{ status_code, status_message,
// success, list_id }` envelope rather than the
// `TMDB_STATUS_RESPONSE_TYPE` shape; mirror that here.
export const build_lists_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<
  TMDB_V3_CLIENT_TYPE,
  | "list_details"
  | "list_item_status"
  | "list_create"
  | "list_add_item"
  | "list_remove_item"
  | "list_clear"
  | "list_delete"
> => {
  return {
    list_details: async (params) => {
      return tmdb_request_fun<TMDB_LIST_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.LIST_DETAILS,
        { list_id: params.list_id },
        { query: { language: params.language } },
        TMDB_LIST_TYPE_Z_CONST,
      );
    },
    list_item_status: async (params) => {
      return tmdb_request_fun<TMDB_LIST_ITEM_STATUS_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.LIST_ITEM_STATUS,
        { list_id: params.list_id },
        { query: { movie_id: params.movie_id } },
        TMDB_LIST_ITEM_STATUS_TYPE_Z_CONST,
      );
    },
    list_create: async (params, body) => {
      Z_LIST_CREATE_BODY.parse(body);
      const session_id = resolve_list_session_id_fun(params, deps);
      return tmdb_request_fun<{
        status_code: number;
        status_message: string;
        success: boolean;
        list_id: number;
      }>(
        deps,
        TMDB_ENDPOINTS_V3.LIST,
        {},
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
          query: { session_id },
        },
        Z_LIST_CREATE_RESPONSE,
      );
    },
    list_add_item: async (params, body) => {
      Z_LIST_ITEM_BODY.parse(body);
      const session_id = resolve_list_session_id_fun(params, deps);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.LIST_ADD_ITEM,
        { list_id: params.list_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
          query: { session_id },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_remove_item: async (params, body) => {
      Z_LIST_ITEM_BODY.parse(body);
      const session_id = resolve_list_session_id_fun(params, deps);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.LIST_REMOVE_ITEM,
        { list_id: params.list_id },
        {
          method: "POST",
          body: body as TMDB_BODY_TYPE,
          query: { session_id },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_clear: async (params) => {
      const session_id = resolve_list_session_id_fun(params, deps);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.LIST_CLEAR,
        { list_id: params.list_id },
        {
          method: "POST",
          query: { session_id },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
    list_delete: async (params) => {
      const session_id = resolve_list_session_id_fun(params, deps);
      return tmdb_request_fun<TMDB_STATUS_RESPONSE_TYPE>(
        deps,
        TMDB_ENDPOINTS_V3.LIST_DETAILS,
        { list_id: params.list_id },
        {
          method: "DELETE",
          query: { session_id },
        },
        TMDB_STATUS_RESPONSE_TYPE_Z_CONST,
      );
    },
  };
};

// =============================================================================
