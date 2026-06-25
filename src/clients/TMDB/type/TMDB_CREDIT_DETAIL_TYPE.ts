// =============================================================================

// Response of `GET /v3/credit/{credit_id}`. A single credit
// record — useful for resolving a `credit_id` (returned by
// credits endpoints) to the cast / crew person, the media
// title, and the role. `media_type` is the only discriminator
// — the `media` field is the per-kind title object.
export type TMDB_CREDIT_DETAIL_TYPE = {
  credit_id: string;
  credit_type: "cast" | "crew";
  media: TMDB_CREDIT_MEDIA_TYPE;
  person: TMDB_CREDIT_PERSON_TYPE;
};

// Title block on a credit record. The shape varies by
// `media_type`; the union below is best-effort optional for
// kind-specific fields.
export type TMDB_CREDIT_MEDIA_TYPE = {
  id: number;
  media_type: "movie" | "tv";
  adult?: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  original_language?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  popularity?: number;
  poster_path: string | null;
  release_date?: string;
  first_air_date?: string;
  title?: string;
  name?: string;
  video?: boolean;
  vote_average?: number;
  vote_count?: number;
  origin_country?: string[];
  character?: string;
  job?: string;
  department?: string;
};

// Person block on a credit record.
export type TMDB_CREDIT_PERSON_TYPE = {
  id: number;
  name: string;
  gender: number | null;
  known_for_department: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
};

// =============================================================================
