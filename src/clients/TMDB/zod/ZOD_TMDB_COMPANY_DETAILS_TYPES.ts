// =============================================================================

import { z } from "zod";
import type {
  TMDB_COMPANY_ALTERNATIVE_NAME_TYPE,
  TMDB_COMPANY_LOGO_TYPE,
} from "../type/TMDB_COMPANY_DETAILS_TYPES";

// =============================================================================

// Zod schema for `TMDB_COMPANY_ALTERNATIVE_NAME_TYPE`. One
// entry in the array returned by
// `GET /v3/company/{company_id}/alternative_names`.
export const TMDB_COMPANY_ALTERNATIVE_NAME_TYPE_Z_CONST = z.object({
  name: z.string(),
  type: z.string(),
}) satisfies z.ZodType<TMDB_COMPANY_ALTERNATIVE_NAME_TYPE>;

/** Array form of `TMDB_COMPANY_ALTERNATIVE_NAME_TYPE_Z_CONST`. */
export const TMDB_COMPANY_ALTERNATIVE_NAMES_TYPE_Z_CONST = z.array(
  TMDB_COMPANY_ALTERNATIVE_NAME_TYPE_Z_CONST,
);

// Zod schema for `TMDB_COMPANY_LOGO_TYPE`. One entry in the
// `logos[]` array returned by
// `GET /v3/company/{company_id}/images`. Same shape as the
// generic `TMDB_IMAGE_TYPE`; kept as a separate schema for
// per-kind type-pinning.
export const TMDB_COMPANY_LOGO_TYPE_Z_CONST = z.object({
  aspect_ratio: z.number(),
  height: z.number(),
  iso_639_1: z.string().nullable(),
  file_path: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
  width: z.number(),
}) satisfies z.ZodType<TMDB_COMPANY_LOGO_TYPE>;

/** Array form of `TMDB_COMPANY_LOGO_TYPE_Z_CONST`. */
export const TMDB_COMPANY_LOGOS_TYPE_Z_CONST = z.array(
  TMDB_COMPANY_LOGO_TYPE_Z_CONST,
);

// =============================================================================
