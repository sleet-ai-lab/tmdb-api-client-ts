// =============================================================================

import { z } from "zod";
import { TMDB_CREW_MEMBERS_TYPE_Z_CONST } from "./ZOD_TMDB_CREW_MEMBER_TYPE";
import { TMDB_TV_NETWORK_TYPE_Z_CONST } from "./ZOD_TMDB_TV_NETWORK_TYPE";
import type {
  TMDB_TV_EPISODE_TYPE,
  TMDB_TV_GUEST_STAR_TYPE,
  TMDB_TV_SEASON_TYPE,
} from "../type/TMDB_TV_SEASON_TYPE";

// =============================================================================

// Zod schema for `TMDB_TV_GUEST_STAR_TYPE`. Same per-person
// shape as a credits cast member, but without `cast_id` (which
// is only on the credits endpoints). `order` is present so the
// guest star list can be sorted by billing.
export const TMDB_TV_GUEST_STAR_TYPE_Z_CONST = z.object({
  adult: z.boolean(),
  gender: z.number().nullable(),
  id: z.number(),
  known_for_department: z.string(),
  name: z.string(),
  original_name: z.string(),
  popularity: z.number(),
  profile_path: z.string().nullable(),
  character: z.string(),
  credit_id: z.string(),
  order: z.number(),
}) satisfies z.ZodType<TMDB_TV_GUEST_STAR_TYPE>;

// Zod schema for `TMDB_TV_EPISODE_TYPE`. One episode in a TV
// season — returned inline in the season envelope's
// `episodes[]` and as `last_episode_to_air` /
// `next_episode_to_air` on a TV detail.
//
// `episode_type`, `crew`, and `guest_stars` are only present
// on the season endpoint's `episodes[]` — the TV detail's
// `last_episode_to_air` / `next_episode_to_air` are stripped
// down without those fields, so they're optional here.
export const TMDB_TV_EPISODE_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
  air_date: z.string(),
  episode_number: z.number(),
  episode_type: z.string().optional(),
  production_code: z.string(),
  runtime: z.number().nullable(),
  season_number: z.number(),
  show_id: z.number().optional(),
  still_path: z.string().nullable(),
  crew: TMDB_CREW_MEMBERS_TYPE_Z_CONST.optional(),
  guest_stars: z.array(TMDB_TV_GUEST_STAR_TYPE_Z_CONST).optional(),
}) satisfies z.ZodType<TMDB_TV_EPISODE_TYPE>;

/** Array form of `TMDB_TV_EPISODE_TYPE_Z_CONST`. */
export const TMDB_TV_EPISODES_TYPE_Z_CONST = z.array(
  TMDB_TV_EPISODE_TYPE_Z_CONST,
);

// Zod schema for `TMDB_TV_SEASON_TYPE`. The envelope returned
// by `/tv/{id}/season/{n}`. `episode_count` is NOT a field on
// this endpoint (it lives on the `seasons[]` summaries returned
// by `/tv/{id}` instead); the season envelope exposes `_id`
// and `networks[]` instead.
export const TMDB_TV_SEASON_TYPE_Z_CONST = z.object({
  _id: z.string(),
  id: z.number(),
  air_date: z.string().nullable(),
  name: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  season_number: z.number(),
  vote_average: z.number(),
  networks: z.array(TMDB_TV_NETWORK_TYPE_Z_CONST),
  episodes: TMDB_TV_EPISODES_TYPE_Z_CONST,
}) satisfies z.ZodType<TMDB_TV_SEASON_TYPE>;

// =============================================================================
