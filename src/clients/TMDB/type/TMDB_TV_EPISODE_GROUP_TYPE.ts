// =============================================================================

// A single TV episode group on
// `/tv/{id}/episode_groups`. `description` is a free-text
// summary; `episode_count` is the number of episodes in the
// group; `group_count` is the number of distinct groups
// (ordered / shuffled / DVD-order, etc.); `name` is the
// group's display name; `network` is the network that
// originally defined the group (may be null); `type` is the
// group kind (e.g. 1 = original air date, 2 = DVD, 5 =
// absolute).
export type TMDB_TV_EPISODE_GROUP_TYPE = {
  id: string;
  name: string;
  description: string;
  episode_count: number;
  group_count: number;
  network: TMDB_TV_EPISODE_GROUP_NETWORK_TYPE | null;
  type: number;
};

export type TMDB_TV_EPISODE_GROUP_NETWORK_TYPE = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

// Response of `/tv/episode_group/{group_id}`. The full
// grouping structure for a TV series' episodes — TMDB
// encodes these as a list of ordered `groups[]`, each with
// an `episodes[]` list that references episodes by `id` and
// `order`. The referenced episodes themselves are best-effort
// optional (TMDB may not have a full record for every
// referenced episode).
export type TMDB_TV_EPISODE_GROUP_DETAIL_TYPE = {
  id: string;
  name: string;
  description: string;
  episode_count: number;
  group_count: number;
  network: TMDB_TV_EPISODE_GROUP_NETWORK_TYPE | null;
  type: number;
  groups: {
    id: string;
    name: string;
    order: number;
    episodes: {
      id: number;
      name: string;
      order: number;
      episode_number?: number;
      season_number?: number;
    }[];
  }[];
};

// =============================================================================
