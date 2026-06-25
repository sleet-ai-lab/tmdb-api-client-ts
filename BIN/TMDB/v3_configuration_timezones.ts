#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_configuration_timezones.ts
// Run:  bun BIN/TMDB/v3_configuration_timezones.ts
// Fetches the static list of TMDB-supported timezones (IANA
// tz database zones grouped by country).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const result = await TMDB_CLIENT.v3.configuration_timezones();
const zoneCount = result.reduce((acc, c) => acc + c.zones.length, 0);
console.log("countries with zones:", result.length);
console.log("total zones:", zoneCount);
console.log("first:", result[0]);

// =============================================================================
