// =============================================================================

import { z } from "zod";
import type {
  TMDB_CERTIFICATION_LIST_TYPE,
  TMDB_CERTIFICATION_TYPE,
} from "../type/TMDB_CERTIFICATION_TYPE";

// =============================================================================

// Zod schema for `TMDB_CERTIFICATION_TYPE`. A single
// certification record.
const TMDB_CERTIFICATION_TYPE_Z_CONST = z.object({
  certification: z.string(),
  meaning: z.string(),
  order: z.number(),
}) satisfies z.ZodType<TMDB_CERTIFICATION_TYPE>;

// Zod schema for `TMDB_CERTIFICATION_LIST_TYPE`. The
// `GET /v3/certification/{movie|tv}/list` response — a map
// from country code to certification list.
export const TMDB_CERTIFICATION_LIST_TYPE_Z_CONST = z.object({
  certifications: z.record(
    z.string(),
    z.array(TMDB_CERTIFICATION_TYPE_Z_CONST),
  ),
}) satisfies z.ZodType<TMDB_CERTIFICATION_LIST_TYPE>;

// =============================================================================
