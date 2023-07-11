/**
 * GET /movies/compare/count?userList={string[]}&filters={FiltersModel}&compareMovieOptions={CompareMovieOptions}
 */
export type GetCompareMoviesCountResponse = {
    numOfMovies: number,
}
