// =============================================================================

import { z } from "zod";
import type { z as zNs } from "zod";
import type { TMDB_PAGINATED_TYPE } from "../type/TMDB_PAGINATED_TYPE";

// =============================================================================

// Build a `z.ZodType<TMDB_PAGINATED_TYPE<T>>` schema for any
// inner result shape. The TS type is generic; the zod schema is
// built per-inner-type by passing the row schema in.
//
// Use this when you need a paginated schema — e.g. for
// `/search/movie` (rows are `TMDB_MOVIE_SEARCH_RESULT_TYPE`)
// and `/search/tv` (rows are `TMDB_TV_SEARCH_RESULT_TYPE`).
export const TMDB_PAGINATED_TYPE_Z_FUN = <T>(
  row: zNs.ZodType<T>,
): zNs.ZodType<TMDB_PAGINATED_TYPE<T>> =>
  z.object({
    page: z.number(),
    results: z.array(row),
    total_pages: z.number(),
    total_results: z.number(),
  });

// =============================================================================
