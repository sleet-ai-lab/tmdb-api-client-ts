# TODO

## TMDB Auth — Write Methods

- [x] Add `TMDB_V4_USER_ACCESS_TOKEN` placeholder to `.env.example` (for v4 user access token with write scope)
- [x] Add `TMDB_V3_SESSION_ID` and `TMDB_V3_ACCOUNT_ID` placeholders to `.env.example` (or an equivalent)
- [x] Set up the TMDB client factory to accept optional user credentials — either a v4 `accessToken` override or a v3 `session_id`/`account_id` — so write methods work without the caller managing sessions manually
- [x] Create a BIN script for the v4 browser auth flow (request token → approve → exchange for access token) to generate the user token once and save it to `.env`
- [x] Create a BIN script for the v3 browser auth flow (request token → approve → exchange for session_id) as an alternative

=================
<br/>
copyright 2026
