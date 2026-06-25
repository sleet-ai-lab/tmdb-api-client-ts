// =============================================================================

import { z } from "zod";
import type { TMDB_COMPANY_SEARCH_RESULT_TYPE } from "../type/TMDB_COMPANY_SEARCH_RESULT_TYPE";

// =============================================================================

// Zod schema for `TMDB_COMPANY_SEARCH_RESULT_TYPE`. One row
// of `/search/company`.
export const TMDB_COMPANY_SEARCH_RESULT_TYPE_Z_CONST = z.object({
  id: z.number(),
  logo_path: z.string().nullable(),
  name: z.string(),
  origin_country: z.string(),
}) satisfies z.ZodType<TMDB_COMPANY_SEARCH_RESULT_TYPE>;

/** Array form of `TMDB_COMPANY_SEARCH_RESULT_TYPE_Z_CONST`. */
export const TMDB_COMPANY_SEARCH_RESULTS_TYPE_Z_CONST = z.array(
  TMDB_COMPANY_SEARCH_RESULT_TYPE_Z_CONST,
);

// =============================================================================
