// =============================================================================

import { ZodError } from "zod";

// =============================================================================

// Error thrown by the TMDB client when a parsed response fails
// zod schema validation.
//
// Construction is internal — the client builds one of these
// from a `ZodError` whenever a response shape doesn't match
// the expected schema. The original `ZodError` is attached as
// `cause` for downstream consumers (logs, tests) that want
// structured issue data.
//
// Callers catch by checking `err instanceof TMDBValidationError`
// separately from `TMDBError` (network / API errors) — the
// validation case usually means the TMDB API contract has
// changed and the local type definitions need updating.
export class TMDBValidationError extends Error {
  readonly endpoint: string;
  readonly issues: ZodError["issues"];

  constructor(endpoint: string, zod_error: ZodError) {
    super(
      `TMDB response validation failed for ${endpoint}: ${zod_error.message}`,
      { cause: zod_error },
    );
    this.name = "TMDBValidationError";
    this.endpoint = endpoint;
    this.issues = zod_error.issues;
  }
}

// =============================================================================
