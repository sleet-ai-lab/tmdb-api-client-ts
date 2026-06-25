// =============================================================================

import { z } from "zod";
import { TMDB_CAST_MEMBERS_TYPE_Z_CONST } from "./ZOD_TMDB_CAST_MEMBER_TYPE";
import { TMDB_CREW_MEMBERS_TYPE_Z_CONST } from "./ZOD_TMDB_CREW_MEMBER_TYPE";
import type { TMDB_TV_CREDITS_TYPE } from "../type/TMDB_TV_CREDITS_TYPE";

// =============================================================================

// Zod schema for `TMDB_TV_CREDITS_TYPE`. Same cast + crew
// envelope shape as the movie credits response.
export const TMDB_TV_CREDITS_TYPE_Z_CONST = z.object({
  id: z.number(),
  cast: TMDB_CAST_MEMBERS_TYPE_Z_CONST,
  crew: TMDB_CREW_MEMBERS_TYPE_Z_CONST,
}) satisfies z.ZodType<TMDB_TV_CREDITS_TYPE>;

// =============================================================================
