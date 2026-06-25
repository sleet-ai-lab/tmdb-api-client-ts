// =============================================================================

import { z } from "zod";
import type {
  TMDB_TV_EPISODE_GROUP_DETAIL_TYPE,
  TMDB_TV_EPISODE_GROUP_NETWORK_TYPE,
  TMDB_TV_EPISODE_GROUP_TYPE,
} from "../type/TMDB_TV_EPISODE_GROUP_TYPE";

// =============================================================================

// Zod schema for the `network` block on a TV episode group
// summary / detail — nullable because the group may not be
// associated with a network.
const TMDB_TV_EPISODE_GROUP_NETWORK_TYPE_Z_CONST = z
  .object({
    id: z.number(),
    logo_path: z.string().nullable(),
    name: z.string(),
    origin_country: z.string(),
  })
  .nullable() satisfies z.ZodType<TMDB_TV_EPISODE_GROUP_NETWORK_TYPE | null>;

// Zod schema for `TMDB_TV_EPISODE_GROUP_TYPE`. One entry
// in the array returned by `/tv/{id}/episode_groups`.
export const TMDB_TV_EPISODE_GROUP_TYPE_Z_CONST = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  episode_count: z.number(),
  group_count: z.number(),
  network: TMDB_TV_EPISODE_GROUP_NETWORK_TYPE_Z_CONST,
  type: z.number(),
}) satisfies z.ZodType<TMDB_TV_EPISODE_GROUP_TYPE>;

/** Array form of `TMDB_TV_EPISODE_GROUP_TYPE_Z_CONST`. */
export const TMDB_TV_EPISODE_GROUPS_TYPE_Z_CONST = z.array(
  TMDB_TV_EPISODE_GROUP_TYPE_Z_CONST,
);

// Zod schema for `TMDB_TV_EPISODE_GROUP_DETAIL_TYPE`. The
// `GET /tv/episode_group/{group_id}` response — the full
// grouping structure for a TV series' episodes.
export const TMDB_TV_EPISODE_GROUP_DETAIL_TYPE_Z_CONST = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  episode_count: z.number(),
  group_count: z.number(),
  network: TMDB_TV_EPISODE_GROUP_NETWORK_TYPE_Z_CONST,
  type: z.number(),
  groups: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      order: z.number(),
      episodes: z.array(
        z.object({
          id: z.number(),
          name: z.string(),
          order: z.number(),
          episode_number: z.number().optional(),
          season_number: z.number().optional(),
        }),
      ),
    }),
  ),
}) satisfies z.ZodType<TMDB_TV_EPISODE_GROUP_DETAIL_TYPE>;

// =============================================================================
