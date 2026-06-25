// =============================================================================

// Response of `GET /v4/account/{account_id}`. The user's public
// account profile — what's shown on their TMDB profile page.
//
// `avatar` is the structured avatar block; `tmdb` and `gravatar`
// are the two sources TMDB aggregates. `iso_639_1` and
// `iso_3166_1` are the user's preferred language / country
// codes; both nullable.
export type TMDB_V4_ACCOUNT_TYPE = {
  id: number;
  username: string;
  name: string;
  include_adult: boolean;
  iso_639_1: string | null;
  iso_3166_1: string | null;
  avatar: {
    gravatar: { hash: string | null };
    tmdb: {
      avatar_path: string | null;
    };
  };
};

// =============================================================================
