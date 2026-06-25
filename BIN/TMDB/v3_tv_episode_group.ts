#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_tv_episode_group.ts
// Run:  bun BIN/TMDB/v3_tv_episode_group.ts
// Edit EPISODE_GROUP_ID to look up a different group. Valid
// IDs can be found via v3_tv_episode_groups.ts.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const EPISODE_GROUP_ID = "5b91f0370e0a267a9090a3a1";

// =============================================================================

const result = await TMDB_CLIENT.v3.tv_episode_group({
  tv_episode_group_id: EPISODE_GROUP_ID,
});
console.log(result);

// =============================================================================
