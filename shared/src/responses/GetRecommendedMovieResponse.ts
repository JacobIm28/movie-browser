import { MovieModel } from "../models/MovieModel";

/**
 * GET /movies/recommended?pageNumber={number}&pageSize={number}
 */
export type GetRecommendedMovieResponse = MovieModel[];
