# TMDB test bins

Per-endpoint scripts that exercise the TMDB client against the
real API. Each bin is a single file: import the shared client,
call one method, log the result.

## Setup

1. Get a Read Access Token from
   <https://www.themoviedb.org/settings/api>.
2. Add it to `.env` in the package root:
   ```
   TMDB_ACCESS_TOKEN=your_token_here
   ```
3. Pick a bin, edit the constants if you want different inputs,
   run it.

## Running a bin

The script reads `Bun.env.TMDB_ACCESS_TOKEN` (auto-loaded from
`.env`), builds the client once via `client.ts`, calls the
endpoint, and prints the raw response.

### Search

```sh
bun BIN/TMDB/v3_search_collection.ts
bun BIN/TMDB/v3_search_company.ts
bun BIN/TMDB/v3_search_keyword.ts
bun BIN/TMDB/v3_search_movie.ts
bun BIN/TMDB/v3_search_multi.ts
bun BIN/TMDB/v3_search_person.ts
bun BIN/TMDB/v3_search_tv.ts
```

### Find

```sh
bun BIN/TMDB/v3_find.ts
```

### Trending

```sh
bun BIN/TMDB/v3_trending_all.ts
bun BIN/TMDB/v3_trending_movie.ts
bun BIN/TMDB/v3_trending_person.ts
bun BIN/TMDB/v3_trending_tv.ts
```

### Discover

```sh
bun BIN/TMDB/v3_discover_movie.ts
bun BIN/TMDB/v3_discover_tv.ts
```

### Movies

```sh
bun BIN/TMDB/v3_movie_details.ts
bun BIN/TMDB/v3_movie_credits.ts
bun BIN/TMDB/v3_movie_alternative_titles.ts
bun BIN/TMDB/v3_movie_changes.ts
bun BIN/TMDB/v3_movie_changes_global.ts
bun BIN/TMDB/v3_movie_external_ids.ts
bun BIN/TMDB/v3_movie_images.ts
bun BIN/TMDB/v3_movie_keywords.ts
bun BIN/TMDB/v3_movie_latest.ts
bun BIN/TMDB/v3_movie_lists.ts
bun BIN/TMDB/v3_movie_now_playing.ts
bun BIN/TMDB/v3_movie_popular.ts
bun BIN/TMDB/v3_movie_recommendations.ts
bun BIN/TMDB/v3_movie_release_dates.ts
bun BIN/TMDB/v3_movie_reviews.ts
bun BIN/TMDB/v3_movie_similar.ts
bun BIN/TMDB/v3_movie_top_rated.ts
bun BIN/TMDB/v3_movie_translations.ts
bun BIN/TMDB/v3_movie_upcoming.ts
bun BIN/TMDB/v3_movie_videos.ts
bun BIN/TMDB/v3_movie_watch_providers.ts
```

### TV

```sh
bun BIN/TMDB/v3_tv_details.ts
bun BIN/TMDB/v3_tv_credits.ts
bun BIN/TMDB/v3_tv_aggregate_credits.ts
bun BIN/TMDB/v3_tv_alternative_titles.ts
bun BIN/TMDB/v3_tv_changes.ts
bun BIN/TMDB/v3_tv_changes_global.ts
bun BIN/TMDB/v3_tv_content_ratings.ts
bun BIN/TMDB/v3_tv_episode_groups.ts
bun BIN/TMDB/v3_tv_episode_group.ts
bun BIN/TMDB/v3_tv_external_ids.ts
bun BIN/TMDB/v3_tv_images.ts
bun BIN/TMDB/v3_tv_keywords.ts
bun BIN/TMDB/v3_tv_latest.ts
bun BIN/TMDB/v3_tv_lists.ts
bun BIN/TMDB/v3_tv_airing_today.ts
bun BIN/TMDB/v3_tv_on_the_air.ts
bun BIN/TMDB/v3_tv_popular.ts
bun BIN/TMDB/v3_tv_recommendations.ts
bun BIN/TMDB/v3_tv_reviews.ts
bun BIN/TMDB/v3_tv_screened_theatrically.ts
bun BIN/TMDB/v3_tv_similar.ts
bun BIN/TMDB/v3_tv_top_rated.ts
bun BIN/TMDB/v3_tv_translations.ts
bun BIN/TMDB/v3_tv_videos.ts
bun BIN/TMDB/v3_tv_watch_providers.ts
```

### TV seasons

```sh
bun BIN/TMDB/v3_tv_season.ts
bun BIN/TMDB/v3_tv_season_aggregate_credits.ts
bun BIN/TMDB/v3_tv_season_changes.ts
bun BIN/TMDB/v3_tv_season_credits.ts
bun BIN/TMDB/v3_tv_season_external_ids.ts
bun BIN/TMDB/v3_tv_season_images.ts
bun BIN/TMDB/v3_tv_season_translations.ts
bun BIN/TMDB/v3_tv_season_videos.ts
bun BIN/TMDB/v3_tv_season_watch_providers.ts
```

### TV episodes

```sh
bun BIN/TMDB/v3_tv_episode.ts
bun BIN/TMDB/v3_tv_episode_changes.ts
bun BIN/TMDB/v3_tv_episode_credits.ts
bun BIN/TMDB/v3_tv_episode_external_ids.ts
bun BIN/TMDB/v3_tv_episode_images.ts
bun BIN/TMDB/v3_tv_episode_translations.ts
bun BIN/TMDB/v3_tv_episode_videos.ts
```

### People

```sh
bun BIN/TMDB/v3_person.ts
bun BIN/TMDB/v3_person_movie_credits.ts
bun BIN/TMDB/v3_person_tv_credits.ts
bun BIN/TMDB/v3_person_changes.ts
bun BIN/TMDB/v3_person_changes_global.ts
bun BIN/TMDB/v3_person_combined_credits.ts
bun BIN/TMDB/v3_person_external_ids.ts
bun BIN/TMDB/v3_person_images.ts
bun BIN/TMDB/v3_person_latest.ts
bun BIN/TMDB/v3_person_popular.ts
bun BIN/TMDB/v3_person_tagged_images.ts
bun BIN/TMDB/v3_person_translations.ts
```

### Collections, companies, networks

```sh
bun BIN/TMDB/v3_collection_details.ts
bun BIN/TMDB/v3_collection_images.ts
bun BIN/TMDB/v3_collection_translations.ts
bun BIN/TMDB/v3_company_details.ts
bun BIN/TMDB/v3_company_alternative_names.ts
bun BIN/TMDB/v3_company_images.ts
bun BIN/TMDB/v3_network_details.ts
bun BIN/TMDB/v3_network_alternative_names.ts
bun BIN/TMDB/v3_network_images.ts
```

### Keywords, genres, certifications

```sh
bun BIN/TMDB/v3_keyword_details.ts
bun BIN/TMDB/v3_keyword_movies.ts
bun BIN/TMDB/v3_genre_movie_list.ts
bun BIN/TMDB/v3_genre_tv_list.ts
bun BIN/TMDB/v3_certification_movie_list.ts
bun BIN/TMDB/v3_certification_tv_list.ts
```

### Configuration

```sh
bun BIN/TMDB/v3_configuration.ts
bun BIN/TMDB/v3_configuration_primary_translations.ts
```

### Watch providers

```sh
bun BIN/TMDB/v3_watch_providers.ts
bun BIN/TMDB/v3_watch_providers_movie.ts
bun BIN/TMDB/v3_watch_providers_tv.ts
```

### Reviews, credits

```sh
bun BIN/TMDB/v3_review.ts
bun BIN/TMDB/v3_credit.ts
```

### Authentication

```sh
bun BIN/TMDB/v3_auth_guest_session.ts
bun BIN/TMDB/v3_auth_browser_flow.ts
bun BIN/TMDB/v4_auth_browser_flow.ts
```

`v3_auth_browser_flow` walks the v3 user-auth flow (request
token → approve → session_id) and writes the resulting
`TMDB_V3_SESSION_ID` + `TMDB_V3_ACCOUNT_ID` to `.env`. The
account_id is provided manually — TMDB does not expose it
via the v3 API given only a session_id.

`v4_auth_browser_flow` walks the v4 user-auth flow (request
token → approve → access_token → session_id) and writes the
resulting `TMDB_V4_USER_ACCESS_TOKEN` + `TMDB_V3_SESSION_ID`

- `TMDB_V3_ACCOUNT_ID` to `.env`. The v4 flow also gives you
  the account_id automatically. **Prefer the v4 flow** — it
  gets you a write-scope v4 access token, a v3-compatible
  session_id, and the account_id in one go.

`v3_auth_guest_session` mints a rate-only guest session; no
browser approval needed.

The `tv_account_states`, `tv_season_account_states`, and
`tv_episode_account_states` reads need a session and aren't
covered by bins yet — they will land with the auth flow bins.

### v4 (modern API)

```sh
bun BIN/TMDB/v4_auth_request_token.ts
```

`v4_auth_request_token` only mints a request token — used by
the higher-level `v4_auth_browser_flow` above. Call it
directly when you want to drive the flow yourself.

## Coverage

Every v3 read endpoint that doesn't need a session has a bin
(108 bins, ~100 read methods). Authenticated reads, account
reads/writes, list CRUD, and rating writes are not yet
covered by bins — they require a v3 / v4 user or guest
session and will land in a follow-up.

## Adding a new bin

1. Copy an existing bin (e.g. `v3_search_movie.ts`) to a new
   file named after the endpoint (e.g. `v3_tv_alternative_titles.ts`).
2. Change the constants to whatever the endpoint takes (a
   `MOVIE_ID`, a `TV_ID`, etc.).
3. Change the call to the matching
   `TMDB_CLIENT.v3.<method>(...)` or
   `TMDB_CLIENT.v4.<method>(...)`.
4. Run it.

=================
<br/>
copyright 2026
