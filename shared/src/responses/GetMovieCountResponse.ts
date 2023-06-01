/*
 * GET /movies/count?searchText={string}&adult={true|false}&genreIds={number},{number}&minimumpopularity={number}
 */
export type GetMovieResponseItem = {
    numOfMovies: number,
}
