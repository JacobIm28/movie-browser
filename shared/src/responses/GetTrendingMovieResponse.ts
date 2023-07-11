import { TrendingMovieModel } from "../models/TrendingMovieModel";

/**
 * GET /movies/trending?pageNumber={number}&pageSize={number}
 */
export type GetTrendingMovieResponse = TrendingMovieModel[];
