// =============================================================================

import { TMDBError } from "./tmdb_error_fun";
import type { TMDB_REQUEST_DEPS_TYPE } from "./tmdb_request_fun";

// =============================================================================

// Resolve the `account_id` / `session_id` needed for a v3
// account-scoped call, falling back from the per-method params
// to the factory-level credentials.
//
// A v3 account / list / rating write needs both an
// `account_id` (path or query) and a `session_id` (query). The
// caller can pass either inline on each call, pre-bind them on
// the factory via `client_tmdb({ sessionId, accountId })`, or
// mix — params win, deps fill the gap. Throws `TMDBError` on
// missing values so the error is consistent with the rest of
// the client's failure mode.
export const resolve_v3_account_auth_fun = (
  params: { account_id?: number; session_id?: string },
  deps: TMDB_REQUEST_DEPS_TYPE,
): { account_id: number; session_id: string } => {
  const account_id = params.account_id ?? deps.account_id;
  const session_id = params.session_id ?? deps.session_id;
  if (account_id === undefined) {
    throw new TMDBError(
      31,
      "TMDB v3 write requires account_id — pass it inline or set client_tmdb({ accountId })",
    );
  }
  if (!session_id) {
    throw new TMDBError(
      31,
      "TMDB v3 write requires session_id — pass it inline or set client_tmdb({ sessionId })",
    );
  }
  return { account_id, session_id };
};

// =============================================================================
