// =============================================================================

import { z } from "zod";
import type { TMDB_PRODUCTION_COMPANY_TYPE } from "../type/TMDB_PRODUCTION_COMPANY_TYPE";

// =============================================================================

// Zod schema for `TMDB_PRODUCTION_COMPANY_TYPE`. Returned inline
// in movie / TV details `production_companies[]` arrays.
export const TMDB_PRODUCTION_COMPANY_TYPE_Z_CONST = z.object({
  id: z.number(),
  logo_path: z.string().nullable(),
  name: z.string(),
  origin_country: z.string(),
}) satisfies z.ZodType<TMDB_PRODUCTION_COMPANY_TYPE>;

/** Array form of `TMDB_PRODUCTION_COMPANY_TYPE_Z_CONST`. */
export const TMDB_PRODUCTION_COMPANIES_TYPE_Z_CONST = z.array(
  TMDB_PRODUCTION_COMPANY_TYPE_Z_CONST,
);

// =============================================================================
