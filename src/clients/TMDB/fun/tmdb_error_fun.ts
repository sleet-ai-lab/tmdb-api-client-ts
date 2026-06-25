// =============================================================================

// Error thrown by the TMDB client when a request fails.
//
// Construction is internal — the client builds one of these
// from the parsed `TMDB_ERROR_TYPE` body whenever the
// underlying `fetch` returns a non-2xx status, or the parsed
// body has `success: false`. Callers catch by checking
// `err instanceof TMDBError`.
export class TMDBError extends Error {
  readonly status_code: number;
  readonly status_message: string;

  constructor(status_code: number, status_message: string) {
    super(`TMDB API error ${status_code}: ${status_message}`);
    this.name = "TMDBError";
    this.status_code = status_code;
    this.status_message = status_message;
  }
}

// =============================================================================
