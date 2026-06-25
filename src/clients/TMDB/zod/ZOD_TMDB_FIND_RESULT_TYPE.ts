// =============================================================================

import { z } from "zod";
import { TMDB_MOVIE_SEARCH_RESULTS_TYPE_Z_CONST } from "./ZOD_TMDB_MOVIE_SEARCH_RESULT_TYPE";
import { TMDB_TV_SEARCH_RESULTS_TYPE_Z_CONST } from "./ZOD_TMDB_TV_SEARCH_RESULT_TYPE";
import type { TMDB_FIND_RESULT_TYPE } from "../type/TMDB_FIND_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_FIND_RESULT_TYPE`. The `/find/{id}`
// response envelope. `person_results`, `tv_episode_results`, and
// `tv_season_results` are typed as `unknown[]` on the TS side
// (the app does not read them) — mirror that here as
// `z.array(z.unknown())`.
export const TMDB_FIND_RESULT_TYPE_Z_CONST = z.object({
  movie_results: TMDB_MOVIE_SEARCH_RESULTS_TYPE_Z_CONST,
  person_results: z.array(z.unknown()),
  tv_results: TMDB_TV_SEARCH_RESULTS_TYPE_Z_CONST,
  tv_episode_results: z.array(z.unknown()),
  tv_season_results: z.array(z.unknown()),
}) satisfies z.ZodType<TMDB_FIND_RESULT_TYPE>;

// =============================================================================
