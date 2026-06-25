// =============================================================================

import { z } from "zod";
import type { TMDB_CLIENT_CONFIG_TYPE } from "../type/TMDB_CLIENT_CONFIG_TYPE";

// =============================================================================

// Zod schema for `TMDB_CLIENT_CONFIG_TYPE`. The configuration
// object passed to `client_tmdb`. The `satisfies`
// clause pins the schema to the existing TS type.
export const TMDB_CLIENT_CONFIG_TYPE_Z_CONST = z.object({
  accessToken: z.string(),
  apiKey: z.string().optional(),
  baseUrlV3: z.string().optional(),
  baseUrlV4: z.string().optional(),
  validate: z.boolean().optional(),
}) satisfies z.ZodType<TMDB_CLIENT_CONFIG_TYPE>;

// =============================================================================
