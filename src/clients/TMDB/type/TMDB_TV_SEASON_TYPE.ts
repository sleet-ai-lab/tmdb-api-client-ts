// =============================================================================

import type { TMDB_CREW_MEMBER_TYPE } from "./TMDB_CREW_MEMBER_TYPE";
import type { TMDB_TV_NETWORK_TYPE } from "./TMDB_TV_NETWORK_TYPE";

// =============================================================================

// `guest_stars[]` entry on a TV episode. Returned inline in the
// season endpoint's `episodes[]` and on
// `last_episode_to_air` / `next_episode_to_air` for a TV detail.
//
// Same per-person fields as a cast member, but without
// `cast_id` (which is only on the credits endpoints). `order`
// is present here too, so callers can sort guest stars by
// billing.
export type TMDB_TV_GUEST_STAR_TYPE = {
  adult: boolean;
  gender: number | null;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  character: string;
  credit_id: string;
  order: number;
};

// One TV episode. Returned inline in:
// - `GET /tv/{id}/season/{n}` (the season envelope's `episodes[]`)
// - `GET /tv/{id}` (as `last_episode_to_air` / `next_episode_to_air`)
//
// Promoted out of the TV details type so the season endpoint can
// import it without dragging in the full TV details type.
//
// `crew`, `guest_stars`, and `episode_type` are only returned
// by the season endpoint. The `last_episode_to_air` /
// `next_episode_to_air` shape on `/tv/{id}` is a stripped-down
// version without those fields, so they're optional here.
export type TMDB_TV_EPISODE_TYPE = {
  id: number;
  name: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  air_date: string;
  episode_number: number;
  /** Episode shape per TMDB ("standard", "mid_season", "finale"). Season endpoint only. */
  episode_type?: string;
  production_code: string;
  runtime: number | null;
  season_number: number;
  show_id?: number;
  still_path: string | null;
  /** Per-episode crew (the director of this specific episode, etc.). Season endpoint only. */
  crew?: TMDB_CREW_MEMBER_TYPE[];
  /** Guest stars billed on this episode. Season endpoint only. */
  guest_stars?: TMDB_TV_GUEST_STAR_TYPE[];
};

// Response of `GET /tv/{id}/season/{n}`. The season envelope
// carries the season-level metadata plus the inline episode list.
//
// TMDB's `id` on a season is a season-specific identifier (not
// a tmdbId); `_id` is the older Mongo-style id TMDB still
// includes on this endpoint. `networks[]` mirrors the same
// shape that `/tv/{id}` exposes.
export type TMDB_TV_SEASON_TYPE = {
  /** Season-specific ID. */
  id: number;
  /** Legacy Mongo-style ID returned by the season endpoint. */
  _id: string;
  /** ISO date string or null. */
  air_date: string | null;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
  /** Networks airing this season (same shape as `/tv/{id}` networks). */
  networks: TMDB_TV_NETWORK_TYPE[];
  episodes: TMDB_TV_EPISODE_TYPE[];
};

// =============================================================================
