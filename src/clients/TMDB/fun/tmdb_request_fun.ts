// =============================================================================

import { z, ZodError } from "zod";
import { TMDBError } from "./tmdb_error_fun";
import { TMDBValidationError } from "./tmdb_validation_error_fun";
import type { TMDB_ERROR_TYPE } from "../type/TMDB_ERROR_TYPE";
import type { TMDB_REQUEST_OPTS_TYPE } from "../type/TMDB_REQUEST_OPTS_TYPE";

// =============================================================================

// Internal dependencies for a TMDB request. Captured by the
// client factory at build time and threaded through to every
// call.
//
// Exported because the per-resource v3 builders (in `fun/v3/`)
// need to type their `deps` parameter the same way the factory
// does. Kept in this file rather than a separate type module
// because it's the implementation contract of `tmdb_request_fun`
// itself — a one-to-one pairing.
//
// `user_access_token` (v4 user access token, write scope) is
// preferred over `access_token` (v4 read token) for v4 calls
// when both are set. For v3 calls, `access_token` is the
// bearer — `user_access_token` is not used there.
//
// `session_id` and `account_id` are the v3 user session
// credentials — injected into query / path params by the
// per-resource builders when the per-method params don't
// already supply them. Lets the caller pass a pre-authenticated
// client to many method calls without re-passing the session
// on each.
export type TMDB_REQUEST_DEPS_TYPE = {
  base_url: string;
  access_token: string;
  user_access_token?: string;
  session_id?: string;
  account_id?: number;
  // When `true` (default), validate parsed responses against
  // the zod schema passed via `schema`. When `false`, skip
  // validation entirely and trust the TS type.
  validate: boolean;
};

// Build a `URL` from a path template, path params, and query
// params. Path placeholders are `{name}` segments — each one
// is replaced with `encodeURIComponent(String(value))`. Query
// params with `undefined` values are filtered out so callers
// can spread optional params without conditional logic.
const build_url_fun = (
  base_url: string,
  path_template: string,
  path_params: Record<string, string | number>,
  query_params:
    | Record<string, string | number | boolean | undefined>
    | undefined,
): URL => {
  let path = path_template;
  for (const [key, value] of Object.entries(path_params)) {
    path = path.replace(`{${key}}`, encodeURIComponent(String(value)));
  }
  const url = new URL(`${base_url}${path}`);
  if (query_params) {
    for (const [key, value] of Object.entries(query_params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url;
};

// Low-level TMDB request. Substitutes path placeholders,
// appends query params, attaches the bearer auth header, and
// parses the JSON response. Throws `TMDBError` on:
//   - non-2xx HTTP status, or
//   - parsed body with `success: false` (TMDB's soft-fail
//     envelope, returned with a 200 status on some endpoints).
//
// Supports both reads (`method: "GET"`, default) and writes
// (`method: "POST" | "PUT" | "DELETE"`, with optional JSON
// `body`). Write endpoints are JSON-in / JSON-out, so `body`
// is serialised with `JSON.stringify` and a `Content-Type`
// header is set automatically when one is supplied.
//
// When `deps.validate === true` AND a `schema` is provided,
// the parsed body is run through the schema and a
// `TMDBValidationError` is thrown on mismatch. This is the
// runtime counterpart to the TS-level types — a drift between
// the wire shape and the local type surfaces immediately
// rather than silently producing untyped junk downstream.
//
// The client factory is the only intended caller — it
// pre-binds the base URL and access token via the `deps` arg.
// Uses the global `fetch`.
export const tmdb_request_fun = async <T>(
  deps: TMDB_REQUEST_DEPS_TYPE,
  path_template: string,
  path_params: Record<string, string | number>,
  opts: TMDB_REQUEST_OPTS_TYPE,
  schema?: z.ZodType<T>,
): Promise<T> => {
  const url = build_url_fun(
    deps.base_url,
    path_template,
    path_params,
    opts.query,
  );
  const method = opts.method ?? "GET";
  const bearer = deps.user_access_token ?? deps.access_token;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${bearer}`,
    Accept: "application/json",
  };
  if (opts.body !== undefined) {
    headers["Content-Type"] = "application/json;charset=utf-8";
  }
  const res = await fetch(url, {
    method,
    headers,
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
  });
  const data = (await res.json()) as T | TMDB_ERROR_TYPE;
  if (
    !res.ok ||
    (typeof data === "object" &&
      data !== null &&
      "success" in data &&
      data.success === false)
  ) {
    const err = data as TMDB_ERROR_TYPE;
    throw new TMDBError(err.status_code, err.status_message);
  }
  if (deps.validate && schema) {
    try {
      return schema.parse(data);
    } catch (e) {
      if (e instanceof ZodError) {
        throw new TMDBValidationError(path_template, e);
      }
      throw e;
    }
  }
  return data as T;
};

// =============================================================================
