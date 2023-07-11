export type TrendingMovieModel = {
    id: number,
    // poster_path prepended with https://image.tmdb.org/t/p/original
    posterUrl: string,
    originalTitle: string,
    title: string,
    // Using ISO-639-1
    originalLanguage: string,
    adult: boolean,
    genreIds: number[],
    popularity: number,
    overview: string,
    averageRating: number,
    favourite: boolean,
    popularityScore: number,
}
