// =============================================================================

// A single entry in the popular people list
// (`/person/popular`). The same shape as the person search
// result row but without `known_for[]` (TMDB intentionally
// omits it here — the popular endpoint is a flat list, the
// search endpoint is enriched).
export type TMDB_POPULAR_PERSON_TYPE = {
  id: number;
  name: string;
  gender: number | null;
  known_for_department?: string | null;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  adult?: boolean;
};

// A single tagged image on
// `/person/{id}/tagged_images`. `media_type` and `media` are
// the movie / TV title the image is tagged to; `media` is a
// slim title block. `image` is the standard image record.
export type TMDB_TAGGED_IMAGE_TYPE = {
  aspect_ratio: number;
  file_path: string;
  height: number;
  id: string;
  iso_639_1: string | null;
  vote_average: number;
  vote_count: number;
  width: number;
  image_type: string;
  media_type: "movie" | "tv";
  media: {
    id: number;
    adult?: boolean;
    backdrop_path: string | null;
    genre_ids?: number[];
    original_language?: string;
    original_title?: string;
    original_name?: string;
    overview?: string;
    popularity?: number;
    poster_path: string | null;
    release_date?: string;
    first_air_date?: string;
    title?: string;
    name?: string;
    video?: boolean;
    vote_average?: number;
    vote_count?: number;
  };
};

// =============================================================================
