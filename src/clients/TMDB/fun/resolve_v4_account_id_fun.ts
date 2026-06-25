// =============================================================================

import { TMDBError } from "./tmdb_error_fun";
import type { TMDB_REQUEST_DEPS_TYPE } from "./tmdb_request_fun";

// =============================================================================

// Resolve the `account_id` for a v4 account-scoped call,
// falling back from the per-method params to the factory-level
// credentials. v4 uses bearer-only auth — there's no
// `session_id` to inject — so this only carries `account_id`.
//
// v4 account / list reads and writes are authorized by the
// bearer token (the v4 user access token, falling back to the
// v4 read access token). The `account_id` flows into the URL
// path.
export const resolve_v4_account_id_fun = (
  params: { account_id?: number },
  deps: TMDB_REQUEST_DEPS_TYPE,
): number => {
  const account_id = params.account_id ?? deps.account_id;
  if (account_id === undefined) {
    throw new TMDBError(
      31,
      "TMDB v4 account call requires account_id — pass it inline or set client_tmdb({ accountId })",
    );
  }
  return account_id;
};

// =============================================================================
