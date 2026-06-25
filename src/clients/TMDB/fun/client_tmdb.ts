// =============================================================================

import {
  TMDB_API_BASE_URL_V3,
  TMDB_API_BASE_URL_V4,
} from "../lib/tmdb_BASE_URL_CONST";
import { build_account_v3_methods_fun } from "./v3/build_account_v3_methods_fun";
import { build_authentication_v3_methods_fun } from "./v3/build_authentication_v3_methods_fun";
import { build_certifications_v3_methods_fun } from "./v3/build_certifications_v3_methods_fun";
import { build_collections_v3_methods_fun } from "./v3/build_collections_v3_methods_fun";
import { build_companies_v3_methods_fun } from "./v3/build_companies_v3_methods_fun";
import { build_configuration_v3_methods_fun } from "./v3/build_configuration_v3_methods_fun";
import { build_credits_v3_methods_fun } from "./v3/build_credits_v3_methods_fun";
import { build_discover_v3_methods_fun } from "./v3/build_discover_v3_methods_fun";
import { build_find_v3_methods_fun } from "./v3/build_find_v3_methods_fun";
import { build_genres_v3_methods_fun } from "./v3/build_keywords_v3_methods_fun";
import {
  build_guest_session_v3_methods_fun,
} from "./v3/build_authentication_v3_methods_fun";
import { build_keywords_v3_methods_fun } from "./v3/build_keywords_v3_methods_fun";
import { build_lists_v3_methods_fun } from "./v3/build_lists_v3_methods_fun";
import { build_movies_v3_methods_fun } from "./v3/build_movies_v3_methods_fun";
import { build_networks_v3_methods_fun } from "./v3/build_networks_v3_methods_fun";
import { build_people_v3_methods_fun } from "./v3/build_people_v3_methods_fun";
import { build_reviews_v3_methods_fun } from "./v3/build_credits_v3_methods_fun";
import { build_search_v3_methods_fun } from "./v3/build_search_v3_methods_fun";
import { build_trending_v3_methods_fun } from "./v3/build_trending_v3_methods_fun";
import { build_tv_v3_methods_fun } from "./v3/build_tv_v3_methods_fun";
import { build_watch_providers_v3_methods_fun } from "./v3/build_watch_providers_v3_methods_fun";
import { build_v4_methods_fun } from "./v4/build_v4_methods_fun";
import { tmdb_image_url_fun } from "./tmdb_image_url_fun";
import type { TMDB_CLIENT_CONFIG_TYPE } from "../type/TMDB_CLIENT_CONFIG_TYPE";
import type { TMDB_CLIENT_TYPE } from "../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build a reusable, fully-typed TMDB API client.
//
// The factory is the only entry point for constructing a
// client — call it once with credentials, then use the
// returned object to call any v3 / v4 endpoint with full
// type safety. The returned client closes over the base
// URL, access token, fetch implementation, and the
// validate-on / validate-off flag; calls are stateless and
// safe to share across requests.
//
// The v3 / v4 namespaces are composed from per-resource
// builders (one per endpoint group, under `fun/v3/` and
// `fun/v4/`). Each builder returns a `Pick` of the
// corresponding client type covering just its methods;
// spreading them into `v3` / `v4` lets TypeScript verify
// structural completeness — if a new method is added to
// `TMDB_V3_CLIENT_TYPE` / `TMDB_V4_CLIENT_TYPE` without
// being wired into a builder, the spread leaves the
// namespace missing a required key and the factory fails
// to typecheck.
//
// Each method validates its parsed response against the
// matching zod schema (when `config.validate !== false`) and
// throws `TMDBValidationError` on mismatch.
//
// Example:
// ```ts
// const tmdb = client_tmdb({
//   accessToken: Bun.env.TMDB_ACCESS_TOKEN!,
// });
// const results = await tmdb.v3.search_movie({ query: "fight club" });
// const details = await tmdb.v3.movie_details({ movie_id: 550 });
// const lists = await tmdb.v4.list_details({ list_id: 12345 });
// ```
export const client_tmdb = (
  config: TMDB_CLIENT_CONFIG_TYPE,
): TMDB_CLIENT_TYPE => {
  const validate = config.validate ?? true;
  const v3_deps = {
    base_url: config.baseUrlV3 ?? TMDB_API_BASE_URL_V3,
    access_token: config.accessToken,
    session_id: config.sessionId,
    account_id: config.accountId,
    validate,
  };
  const v4_deps = {
    base_url: config.baseUrlV4 ?? TMDB_API_BASE_URL_V4,
    access_token: config.accessToken,
    user_access_token: config.userAccessToken,
    account_id: config.accountId,
    validate,
  };

  return {
    v3: {
      ...build_search_v3_methods_fun(v3_deps),
      ...build_find_v3_methods_fun(v3_deps),
      ...build_trending_v3_methods_fun(v3_deps),
      ...build_discover_v3_methods_fun(v3_deps),
      ...build_movies_v3_methods_fun(v3_deps),
      ...build_tv_v3_methods_fun(v3_deps),
      ...build_people_v3_methods_fun(v3_deps),
      ...build_collections_v3_methods_fun(v3_deps),
      ...build_companies_v3_methods_fun(v3_deps),
      ...build_networks_v3_methods_fun(v3_deps),
      ...build_keywords_v3_methods_fun(v3_deps),
      ...build_genres_v3_methods_fun(v3_deps),
      ...build_certifications_v3_methods_fun(v3_deps),
      ...build_configuration_v3_methods_fun(v3_deps),
      ...build_watch_providers_v3_methods_fun(v3_deps),
      ...build_credits_v3_methods_fun(v3_deps),
      ...build_reviews_v3_methods_fun(v3_deps),
      ...build_account_v3_methods_fun(v3_deps),
      ...build_authentication_v3_methods_fun(v3_deps),
      ...build_guest_session_v3_methods_fun(v3_deps),
      ...build_lists_v3_methods_fun(v3_deps),
    },
    v4: build_v4_methods_fun(v4_deps),
    image_url: tmdb_image_url_fun,
  };
};

// =============================================================================
