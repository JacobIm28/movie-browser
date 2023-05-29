/**
 * GET /movies?pageNumber={number}&pageSize={number}&searchText={string}&adult={true|false}&genreIds={number},{number}&minimumpopularity={number}
 */
export type GetMovieResponse = {
    // poster_path prepended with https://image.tmdb.org/t/p/original
    posterUrl: string,
    originalTitle: string,
    title: string,
    adult: boolean,
    genreIds: number[],
    popularity: number,
    overview: string,
}[];
