# TMDB Client

The TMDB client is a reusable, fully-typed wrapper around [The Movie
Database](https://www.themoviedb.org/) API. It lives at
`src/clients/TMDB/` in this package and is exported from the package
root.

```ts
import { client_tmdb } from "@sleet-ai/tmdb-api-client";
```

The client is environment-agnostic — no `Bun.env` reads, no implicit
credentials — so the same factory call works in Node, Bun, the
browser, or a test harness.

The client exposes a `v3` namespace (TMDB's legacy REST API) and a
`v4` namespace (TMDB's modern REST API — auth flow, account, and
lists). Both namespaces are type-safe end-to-end: every endpoint
becomes a method with a fully-typed params object and a fully-typed
return value, and the response is run through a zod schema at
runtime when validation is enabled.

---

## Configuration

`client_tmdb` takes a single config object:

```ts
type TMDB_CLIENT_CONFIG_TYPE = {
  accessToken: string; // required — TMDB Read Access Token (bearer)
  userAccessToken?: string; // optional — v4 user access token (write scope)
  sessionId?: string; // optional — v3 session_id (for v3 writes)
  accountId?: number; // optional — v3 account_id (for v3 account-scoped calls)
  apiKey?: string; // optional — legacy v3 api_key (query string)
  baseUrlV3?: string; // optional — override v3 base URL
  baseUrlV4?: string; // optional — override v4 base URL
  validate?: boolean; // optional — defaults to true
};
```

| Field             | Required | Purpose                                                                                                                                                                                                                                                                             |
| ----------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accessToken`     | yes      | Your Read Access Token from [TMDB API settings](https://www.themoviedb.org/settings/api). TMDB calls this a "v4 token" — it's their standard bearer credential and works for both v3 and v4 reads. Sent as `Authorization: Bearer …` on every call unless `userAccessToken` is set. |
| `userAccessToken` | no       | A v4 user access token (write scope) from `bin/TMDB/v4_auth_browser_flow.ts`. When set, it overrides `accessToken` as the bearer credential for v4 calls. Pair with `sessionId` and `accountId` to also enable v3 writes.                                                           |
| `sessionId`       | no       | A v3 user session id from `bin/TMDB/v3_auth_browser_flow.ts` (or the v4 flow's last step). When set, the per-method `session_id` param is no longer required — the client injects it into the query string for v3 write endpoints.                                                  |
| `accountId`       | no       | The v3 account id that pairs with `sessionId`. When set, the per-method `account_id` param is no longer required — the client injects it into the URL path (and as a query param where applicable).                                                                                 |
| `apiKey`          | no       | The legacy v3 API key (sent as `?api_key=…`). Only needed for the few endpoints that don't accept bearer auth.                                                                                                                                                                      |
| `baseUrlV3`       | no       | Override the v3 base URL. Defaults to `https://api.themoviedb.org/3`.                                                                                                                                                                                                               |
| `baseUrlV4`       | no       | Override the v4 base URL. Defaults to `https://api.themoviedb.org/4`.                                                                                                                                                                                                               |
| `validate`        | no       | When `true` (default), parsed responses are run through their per-endpoint zod schemas and a `TMDBValidationError` is thrown on mismatch. Set to `false` to skip validation.                                                                                                        |

### Getting tokens

1. Sign up at <https://www.themoviedb.org/signup>.
2. Go to **Settings → API** and request an API key (v3) and a
   Read Access Token (v4).
3. Pass the v4 read token to `client_tmdb`. v3 key is only
   needed for legacy endpoints.
4. To enable write methods, run the browser auth flow once:
   ```sh
   bun BIN/TMDB/v4_auth_browser_flow.ts   # preferred — gives v4 + v3 creds
   # or
   bun BIN/TMDB/v3_auth_browser_flow.ts   # v3 only, account_id typed manually
   ```
   Both scripts walk the 3-step browser flow and write the
   resulting credentials to `.env`.

---

## Creating a client

```ts
import { client_tmdb } from "@sleet-ai/tmdb-api-client";

const tmdb = client_tmdb({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
});
```

The returned object is stateless and safe to share across requests
and modules — build it once, reuse it.

```ts
// bun
const tmdb = client_tmdb({
  accessToken: Bun.env.TMDB_ACCESS_TOKEN!,
});

// node
const tmdb = client_tmdb({
  accessToken: process.env.TMDB_ACCESS_TOKEN!,
});
```

---

## The v3 namespace

The `v3` namespace covers the full legacy REST API. Methods are
grouped by resource: search, find, discover, trending, movies, TV,
people, collections, companies, networks, keywords, genres,
certifications, configuration, watch providers, reviews, credits,
account, authentication, and lists.

### Search

```ts
// multi-kind search
const movies = await tmdb.v3.search_movie({ query: "fight club" });
const shows = await tmdb.v3.search_tv({ query: "breaking bad" });
const person = await tmdb.v3.search_person({ query: "Brad Pitt" });
const company = await tmdb.v3.search_company({ query: "Disney" });
const collection = await tmdb.v3.search_collection({ query: "Matrix" });
const keyword = await tmdb.v3.search_keyword({ query: "heist" });
const multi = await tmdb.v3.search_multi({ query: "spider" });
```

### Find (external id → TMDB record)

```ts
const result = await tmdb.v3.find({
  external_id: "tt0114369",
  external_source: "imdb_id",
});
// `external_source` is a string literal union — imdb_id, tvdb_id,
// wikidata_id, facebook_id, instagram_id, tiktok_id, twitter_id,
// youtube_id, freebase_mid, freebase_id.
```

### Discover and trending

```ts
const popular = await tmdb.v3.discover_movie({
  sort_by: "popularity.desc",
  page: 1,
  with_genres: "28,12", // comma-separated ids
  "primary_release_date.gte": "2020-01-01",
});
const tvDiscover = await tmdb.v3.discover_tv({
  sort_by: "first_air_date.desc",
  with_networks: "213", // Netflix
});

const trending = await tmdb.v3.trending_movie({ time_window: "day" });
const trendingAll = await tmdb.v3.trending_all({ time_window: "week" });
// `time_window` is `"day"` or `"week"`.
```

### Movies, TV, people

Each resource has detail (`*_details`), per-id sub-resources
(`*_credits`, `*_images`, `*_videos`, `*_translations`,
`*_external_ids`, `*_keywords`, `*_lists`, `*_recommendations`,
`*_similar`, `*_reviews`, `*_watch_providers`, `*_alternative_titles`,
`*_release_dates`, `*_changes`), and list-shaped endpoints
(`*_popular`, `*_top_rated`, `*_latest`, `*_now_playing`,
`*_upcoming`, `*_airing_today`, `*_on_the_air`).

TV adds the season and episode sub-resources:
`tv_season`, `tv_season_*`, `tv_episode`, `tv_episode_*`,
`tv_episode_group`, `tv_episode_groups`, `tv_aggregate_credits`.

People add `person_movie_credits`, `person_tv_credits`,
`person_combined_credits`, `person_tagged_images`,
`person_translations`, `person_popular`, `person_latest`,
`person_changes`.

```ts
const movie = await tmdb.v3.movie_details({ movie_id: 550 });
const credits = await tmdb.v3.movie_credits({ movie_id: 550 });
const images = await tmdb.v3.movie_images({ movie_id: 550 });
const videos = await tmdb.v3.movie_videos({ movie_id: 550 });

const show = await tmdb.v3.tv_details({ tv_id: 1396 });
const season1 = await tmdb.v3.tv_season({ tv_id: 1396, season_number: 1 });
const ep1 = await tmdb.v3.tv_episode({
  tv_id: 1396,
  season_number: 1,
  episode_number: 1,
});

const person = await tmdb.v3.person({ person_id: 819 });
const filmog = await tmdb.v3.person_movie_credits({ person_id: 819 });
const combined = await tmdb.v3.person_combined_credits({ person_id: 819 });
```

### Collections, companies, networks, keywords

```ts
const collection = await tmdb.v3.collection_details({ collection_id: 10 });
const company = await tmdb.v3.company_details({ company_id: 1 });
const network = await tmdb.v3.network_details({ network_id: 213 });
const keyword = await tmdb.v3.keyword_details({ keyword_id: 825 });
const keywordMovies = await tmdb.v3.keyword_movies({ keyword_id: 825 });
```

### Genres, certifications, configuration, watch providers

```ts
const movieGenres = await tmdb.v3.genre_movie_list({ language: "en-US" });
const tvGenres = await tmdb.v3.genre_tv_list({ language: "en-US" });
const movieCerts = await tmdb.v3.certification_movie_list();
const tvCerts = await tmdb.v3.certification_tv_list();
const config = await tmdb.v3.configuration();
const countries = await tmdb.v3.configuration_countries();
const languages = await tmdb.v3.configuration_languages();
const watchProviders = await tmdb.v3.watch_providers_movie({
  watch_region: "US",
});
const watchRegions = await tmdb.v3.watch_providers_regions();
```

### Reviews, credits

```ts
const review = await tmdb.v3.review({ review_id: "5f1b8b9d9b6c6c0023b3b3b3" });
const credit = await tmdb.v3.credit({ credit_id: "5f1b8b9d9b6c6c0023b3b3b3" });
```

### Account (user-scoped reads + writes)

Account-scoped methods require the caller to pass a `session_id`
(and the matching `account_id`) on each call. To get a session,
walk the v3 auth flow (see [Authentication](#authentication) below)
or use the v4 flow and call `auth_create_session_from_v4` to
exchange a v4 `access_token` for a v3 `session_id`.

When the client is built with `client_tmdb({ sessionId,
accountId })`, the `session_id` / `account_id` params are
optional — the client injects them from the factory-level
credentials. Inline values still win when both are provided.

```ts
// pre-bound credentials: no per-call session_id / account_id
const tmdb = client_tmdb({
  accessToken: Bun.env.TMDB_ACCESS_TOKEN!,
  sessionId: Bun.env.TMDB_V3_SESSION_ID,
  accountId: Number(Bun.env.TMDB_V3_ACCOUNT_ID),
});

const me = await tmdb.v3.account();
const favs = await tmdb.v3.account_favorite_movies();
const lists = await tmdb.v3.account_lists();

// Add / remove a favorite (write — body required)
await tmdb.v3.add_favorite(undefined, {
  media_type: "movie",
  media_id: 550,
  favorite: true,
});

// Add / remove from watchlist
await tmdb.v3.add_to_watchlist(undefined, {
  media_type: "tv",
  media_id: 1396,
  watchlist: true,
});

// ...or pass them inline if you want to override per call:
await tmdb.v3.account({
  account_id: 99999,
  session_id: "different-session",
});
```

### Authentication

The v3 user-auth flow is the standard 3-step process:
create a request token → user approves it in the browser →
exchange the approved token for a `session_id`. For most
callers the simpler path is to run
`bun BIN/TMDB/v4_auth_browser_flow.ts` once — it walks the
flow and writes the resulting `TMDB_V4_USER_ACCESS_TOKEN`,
`TMDB_V3_SESSION_ID`, and `TMDB_V3_ACCOUNT_ID` to `.env`.

```ts
// step 1: create a request token
const { request_token } = await tmdb.v3.auth_create_request_token();

// step 2: send the user to https://www.themoviedb.org/authenticate/{request_token}
// (or call auth_validate_with_login with their username/password)

// step 3: exchange the approved token for a session_id
const { session_id } = await tmdb.v3.auth_create_session({ request_token });
```

Guest sessions are limited (rate only) but don't require user
auth:

```ts
const { guest_session_id } = await tmdb.v3.auth_create_guest_session();
```

To bridge a v4 `access_token` to a v3 `session_id`:

```ts
const { session_id } = await tmdb.v3.auth_create_session_from_v4({
  access_token: "your-v4-access-token",
});
```

To delete a session (logs the user out):

```ts
await tmdb.v3.auth_delete_session({ session_id });
```

For the v4 user flow, see [The v4 namespace](#the-v4-namespace)
below.

### Lists

```ts
// read
const list = await tmdb.v3.list_details({ list_id: 12345 });
const status = await tmdb.v3.list_item_status({
  list_id: 12345,
  movie_id: 550,
});

// writes (require session_id — inline or from the factory)
const { list_id } = await tmdb.v3.list_create(undefined, {
  name: "My List",
  description: "faves",
});
await tmdb.v3.list_add_item({ list_id }, { media_id: 550 });
await tmdb.v3.list_remove_item({ list_id }, { media_id: 550 });
await tmdb.v3.list_clear({ list_id });
await tmdb.v3.list_delete({ list_id });
```

### Ratings

Rate a movie, TV series, or episode. Rating endpoints accept
either `session_id` (for logged-in users, inline or
factory-bound) or `guest_session_id` (for guests).

```ts
// logged-in (session_id from factory)
await tmdb.v3.rate_movie({ movie_id: 550 }, { value: 8.5 });
await tmdb.v3.rate_episode(
  { tv_id: 1396, season_number: 1, episode_number: 1 },
  { value: 10 },
);

// guest session
await tmdb.v3.rate_tv(
  { tv_id: 1396, guest_session_id: "your-guest-id" },
  { value: 9 },
);

// delete a rating
await tmdb.v3.delete_movie_rating({ movie_id: 550 });
await tmdb.v3.delete_tv_rating({ tv_id: 1396 });
await tmdb.v3.delete_episode_rating({
  tv_id: 1396,
  season_number: 1,
  episode_number: 1,
});
```

### Append to response

Most detail endpoints (`movie_details`, `tv_details`, `person`,
`tv_season`, `tv_episode`) accept an `append_to_response` query
param — a comma-separated list of sub-resources to fold into the
response. The return type is just the primary detail shape;
appended sub-resources land in additional fields you can read off
the parsed response.

```ts
const movie = await tmdb.v3.movie_details({
  movie_id: 550,
  append_to_response: "credits,images,videos,keywords",
});
```

---

## The v4 namespace

The `v4` namespace covers TMDB's modern REST API. v4 is used for
the user-auth flow and for account / list reads + writes (using a
v4 `access_token` as the bearer credential — no `session_id`
needed).

### Auth flow

```ts
// step 1: create a request token (with optional redirect URL)
const { request_token } = await tmdb.v4.auth_create_request_token({
  redirect_to: "https://myapp.com/auth/callback",
});

// step 2: user approves the token at
// https://www.themoviedb.org/authenticate/{request_token}

// step 3: exchange for a v4 access token
const { access_token, account_id } = await tmdb.v4.auth_create_access_token({
  request_token,
});

// step 4 (optional): exchange for a v3-compatible session_id
const { session_id } = await tmdb.v4.auth_create_session({ access_token });
```

### Account

The v4 account reads mirror the v3 ones, but use bearer auth with
the v4 `user_access_token` (falling back to `accessToken`). When
the client is built with `client_tmdb({ userAccessToken,
accountId })`, the `account_id` param is optional — the client
injects it from the factory-level credential.

```ts
// pre-bound: bearer = v4 user access token (write scope)
const tmdb = client_tmdb({
  accessToken: Bun.env.TMDB_ACCESS_TOKEN!,
  userAccessToken: Bun.env.TMDB_V4_USER_ACCESS_TOKEN,
  accountId: Number(Bun.env.TMDB_V3_ACCOUNT_ID),
});

const me = await tmdb.v4.account();
const favs = await tmdb.v4.account_favorite_movies();
const recs = await tmdb.v4.account_movie_recommendations();

await tmdb.v4.add_favorite(undefined, {
  media_type: "movie",
  media_id: 550,
  favorite: true,
});

// ...or pass account_id inline:
await tmdb.v4.account({ account_id: 99999 });
```

### Lists

Same as v3, but with bearer auth:

```ts
const { list_id } = await tmdb.v4.list_create(undefined, {
  name: "My List",
  description: "faves",
  public: true,
});
await tmdb.v4.list_add_item({ list_id }, { media_id: 550 });
```

---

## Image URLs

The client includes a pure URL composer for TMDB image paths (no
network call). Pass a `poster_path` or `backdrop_path` from any TMDB
response, plus the kind, to get a full image URL.

```ts
const url = tmdb.image_url("/abc.jpg", "poster");
// → "https://image.tmdb.org/t/p/w500/abc.jpg"

const url2 = tmdb.image_url("/xyz.jpg", "backdrop");
// → "https://image.tmdb.org/t/p/w1280/xyz.jpg"
```

Sizes are defined in `TMDB_IMAGE_SIZES` and can be overridden per
kind — see `src/clients/TMDB/lib/tmdb_IMAGE_SIZES_CONST.ts`.

---

## Error handling

Every method throws a `TMDBError` when the request fails. The error
is built from the parsed `TMDB_ERROR_TYPE` body returned by TMDB:

```ts
import { TMDBError } from "@sleet-ai/tmdb-api-client";

try {
  const movie = await tmdb.v3.movie_details({ movie_id: 99999999 });
} catch (err) {
  if (err instanceof TMDBError) {
    console.error(err.status_code, err.status_message);
    // e.g. 34 "The resource you requested could not be found."
  } else {
    throw err; // network / parse failure
  }
}
```

`TMDBError` is thrown on both non-2xx HTTP statuses and on TMDB's
soft-fail envelope (`success: false` in a 200 body).

If response validation is enabled (the default), a
`TMDBValidationError` is thrown when a parsed response fails its
zod schema. This usually means the TMDB API contract has drifted
and a local type needs updating.

```ts
import { TMDBValidationError } from "@sleet-ai/tmdb-api-client";

try {
  const movie = await tmdb.v3.movie_details({ movie_id: 550 });
} catch (err) {
  if (err instanceof TMDBValidationError) {
    console.error("endpoint:", err.endpoint);
    console.error("issues:", err.issues);
  }
}
```

---

## File map

```
src/clients/TMDB/
├── fun/
│   ├── client_tmdb.ts        # the factory; build the client here
│   ├── resolve_v3_account_auth_fun.ts   # account_id / session_id fallback
│   ├── resolve_v4_account_id_fun.ts     # account_id fallback
│   ├── tmdb_error_fun.ts                # TMDBError class
│   ├── tmdb_image_url_fun.ts            # image URL composer
│   ├── tmdb_request_fun.ts              # low-level fetch + path templating
│   ├── tmdb_validation_error_fun.ts     # TMDBValidationError class
│   ├── v3/
│   │   ├── build_account_v3_methods_fun.ts
│   │   ├── build_authentication_v3_methods_fun.ts
│   │   ├── build_certifications_v3_methods_fun.ts
│   │   ├── build_collections_v3_methods_fun.ts
│   │   ├── build_companies_v3_methods_fun.ts
│   │   ├── build_configuration_v3_methods_fun.ts
│   │   ├── build_credits_v3_methods_fun.ts
│   │   ├── build_discover_v3_methods_fun.ts
│   │   ├── build_find_v3_methods_fun.ts
│   │   ├── build_keywords_v3_methods_fun.ts   # keywords + genres
│   │   ├── build_lists_v3_methods_fun.ts
│   │   ├── build_movies_v3_methods_fun.ts
│   │   ├── build_networks_v3_methods_fun.ts
│   │   ├── build_people_v3_methods_fun.ts
│   │   ├── build_search_v3_methods_fun.ts
│   │   ├── build_trending_v3_methods_fun.ts
│   │   ├── build_tv_v3_methods_fun.ts
│   │   └── build_watch_providers_v3_methods_fun.ts
│   └── v4/
│       └── build_v4_methods_fun.ts
├── lib/
│   ├── tmdb_BASE_URL_CONST.ts           # v3 / v4 / image hosts
│   ├── tmdb_ENDPOINTS_CONST.ts          # path templates per version
│   └── tmdb_IMAGE_SIZES_CONST.ts        # w500 / w1280 by kind
├── type/
│   ├── TMDB_CLIENT_TYPE.ts              # the client shape (v3, v4, image_url)
│   ├── TMDB_CLIENT_CONFIG_TYPE.ts       # factory config
│   ├── TMDB_REQUEST_OPTS_TYPE.ts        # method/body/query options
│   ├── TMDB_*_TYPE.ts                   # one type per TMDB response shape
│   └── …
├── zod/
│   ├── ZOD_TMDB_*_TYPE.ts               # one zod schema per response shape
│   └── …
└── index.ts                              # public barrel
```

=================
<br/>
copyright 2026
