#!/usr/bin/env bun
// =============================================================================
// bin/TMDB/v3_configuration.ts
// Run:  bun BIN/TMDB/v3_configuration.ts
// Fetches the static TMDB configuration (image hosts, sizes,
// change-key list, languages, countries, jobs, timezones).
// =============================================================================

import { TMDB_CLIENT } from "./client";

// =============================================================================

const config = await TMDB_CLIENT.v3.configuration();
console.log("image hosts:", config.images.base_url);
console.log("poster sizes:", config.images.poster_sizes);
console.log("change keys:", config.change_keys.length, "keys");

const countries = await TMDB_CLIENT.v3.configuration_countries({});
const languages = await TMDB_CLIENT.v3.configuration_languages({});
const jobs = await TMDB_CLIENT.v3.configuration_jobs({});
const timezones = await TMDB_CLIENT.v3.configuration_timezones();
console.log("countries:", countries.length, "languages:", languages.length);
console.log("jobs:", jobs.length, "timezones:", timezones.length);

// =============================================================================
