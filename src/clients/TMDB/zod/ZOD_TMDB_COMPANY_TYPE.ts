// =============================================================================

import { z } from "zod";
import type { TMDB_COMPANY_TYPE } from "../type/TMDB_COMPANY_TYPE";

// =============================================================================

// Zod schema for `TMDB_COMPANY_TYPE`. The
// `GET /v3/company/{company_id}` response.
export const TMDB_COMPANY_TYPE_Z_CONST = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  headquarters: z.string(),
  homepage: z.string(),
  logo_path: z.string().nullable(),
  origin_country: z.string(),
  parent_company: z.string().nullable(),
}) satisfies z.ZodType<TMDB_COMPANY_TYPE>;

// =============================================================================
