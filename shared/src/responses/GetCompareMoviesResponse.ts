import { CompareMovieModel } from "../models/CompareMovieModel";

/**
 * GET /movies?pageNumber={number}&pageSize={number}&userList={string[]}&filters={FiltersModel}
 */
export type GetCompareMoviesResponse = CompareMovieModel[];
