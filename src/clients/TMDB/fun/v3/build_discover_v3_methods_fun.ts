// =============================================================================

import { TMDB_ENDPOINTS_V3 } from "../../lib/tmdb_ENDPOINTS_CONST";
import { TMDB_MOVIE_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import { TMDB_PAGINATED_TYPE_Z_FUN } from "../../zod/ZOD_TMDB_PAGINATED_TYPE";
import { TMDB_TV_LISTING_TYPE_Z_CONST } from "../../zod/ZOD_TMDB_MOVIE_LISTING_TYPE";
import {
  tmdb_request_fun,
  type TMDB_REQUEST_DEPS_TYPE,
} from "../tmdb_request_fun";
import type { TMDB_MOVIE_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_PAGINATED_TYPE } from "../../type/TMDB_PAGINATED_TYPE";
import type { TMDB_TV_LISTING_TYPE } from "../../type/TMDB_MOVIE_LISTING_TYPE";
import type { TMDB_V3_CLIENT_TYPE } from "../../type/TMDB_CLIENT_TYPE";

// =============================================================================

// Build the v3 discover namespace — `/discover/movie` and
// `/discover/tv`. Each has 30+ query parameters; we expose
// them as named fields on the params type (defined in
// `TMDB_CLIENT_TYPE`) for type safety. `undefined` values
// are filtered out at request time so callers can spread
// optional params without conditional logic.
export const build_discover_v3_methods_fun = (
  deps: TMDB_REQUEST_DEPS_TYPE,
): Pick<TMDB_V3_CLIENT_TYPE, "discover_movie" | "discover_tv"> => {
  return {
    discover_movie: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_MOVIE_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.DISCOVER_MOVIE,
        {},
        {
          query: {
            language: params.language,
            region: params.region,
            sort_by: params.sort_by,
            include_adult: params.include_adult,
            include_video: params.include_video,
            page: params.page,
            primary_release_year: params.primary_release_year,
            year: params.year,
            "primary_release_date.gte": params["primary_release_date.gte"],
            "primary_release_date.lte": params["primary_release_date.lte"],
            "release_date.gte": params["release_date.gte"],
            "release_date.lte": params["release_date.lte"],
            "vote_average.gte": params["vote_average.gte"],
            "vote_average.lte": params["vote_average.lte"],
            "vote_count.gte": params["vote_count.gte"],
            "vote_count.lte": params["vote_count.lte"],
            "with_runtime.gte": params["with_runtime.gte"],
            "with_runtime.lte": params["with_runtime.lte"],
            with_genres: params.with_genres,
            without_genres: params.without_genres,
            with_companies: params.with_companies,
            without_companies: params.without_companies,
            with_cast: params.with_cast,
            with_crew: params.with_crew,
            with_people: params.with_people,
            with_keywords: params.with_keywords,
            without_keywords: params.without_keywords,
            with_original_language: params.with_original_language,
            with_origin_country: params.with_origin_country,
            with_watch_providers: params.with_watch_providers,
            without_watch_providers: params.without_watch_providers,
            with_release_type: params.with_release_type,
            watch_region: params.watch_region,
            with_watch_monetization_types:
              params.with_watch_monetization_types,
            certification: params.certification,
            "certification.gte": params["certification.gte"],
            "certification.lte": params["certification.lte"],
            certification_country: params.certification_country,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_MOVIE_LISTING_TYPE_Z_CONST),
      );
    },
    discover_tv: async (params) => {
      return tmdb_request_fun<TMDB_PAGINATED_TYPE<TMDB_TV_LISTING_TYPE>>(
        deps,
        TMDB_ENDPOINTS_V3.DISCOVER_TV,
        {},
        {
          query: {
            language: params.language,
            sort_by: params.sort_by,
            page: params.page,
            "first_air_date.gte": params["first_air_date.gte"],
            "first_air_date.lte": params["first_air_date.lte"],
            first_air_date_year: params.first_air_date_year,
            "vote_average.gte": params["vote_average.gte"],
            "vote_average.lte": params["vote_average.lte"],
            "vote_count.gte": params["vote_count.gte"],
            "vote_count.lte": params["vote_count.lte"],
            "with_runtime.gte": params["with_runtime.gte"],
            "with_runtime.lte": params["with_runtime.lte"],
            with_genres: params.with_genres,
            without_genres: params.without_genres,
            with_networks: params.with_networks,
            with_companies: params.with_companies,
            with_countries: params.with_countries,
            with_original_language: params.with_original_language,
            with_keywords: params.with_keywords,
            without_keywords: params.without_keywords,
            with_watch_providers: params.with_watch_providers,
            without_watch_providers: params.without_watch_providers,
            with_status: params.with_status,
            with_type: params.with_type,
            watch_region: params.watch_region,
            with_watch_monetization_types:
              params.with_watch_monetization_types,
            include_null_first_air_dates: params.include_null_first_air_dates,
            screened_theatrically: params.screened_theatrically,
          },
        },
        TMDB_PAGINATED_TYPE_Z_FUN(TMDB_TV_LISTING_TYPE_Z_CONST),
      );
    },
  };
};

// =============================================================================
