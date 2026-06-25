// =============================================================================

import { z } from "zod";
import type { TMDB_IMAGE_KIND_TYPE } from "../type/TMDB_IMAGE_KIND_TYPE";

// =============================================================================

// Zod schema for `TMDB_IMAGE_KIND_TYPE`. Discriminates between
// the two image kinds TMDB's CDN serves. Literal union, no
// `null` / `undefined`.
export const TMDB_IMAGE_KIND_TYPE_Z_CONST = z.union([
  z.literal("poster"),
  z.literal("backdrop"),
]) satisfies z.ZodType<TMDB_IMAGE_KIND_TYPE>;

// =============================================================================
