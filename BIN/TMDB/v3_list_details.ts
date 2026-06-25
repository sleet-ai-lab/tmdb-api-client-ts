#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_list_details.ts
// Run:  bun BIN/TMDB/v3_list_details.ts
// Edit LIST_ID to inspect a different list. Public endpoint —
// no auth required. Lists are user-curated collections on TMDB.
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const LIST_ID = 10; // "The Lord of the Rings"
// Fetch the list details (name, description, items, etc.).
const list = await TMDB_CLIENT.v3.list_details({ list_id: LIST_ID });
console.log("name:", list.name);
console.log("description:", list.description);
console.log("item count:", list.item_count);
if (list.results?.[0]) console.log("first item:", list.results[0]);

// =============================================================================
