import { MovieModel } from "../models/MovieModel";

/**
 * GET /movies?pageNumber={number}&pageSize={number}&sortBy={string}&searchText={string}&adult={true|false}&genreIds={number},{number}&minimumpopularity={number}
 */
export type GetMovieResponse = MovieModel[];
