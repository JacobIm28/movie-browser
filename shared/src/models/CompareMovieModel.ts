export type CompareMovieModel = {
    id: number,
    // poster_path prepended with https://image.tmdb.org/t/p/original
    posterUrl: string,
    originalTitle: string,
    title: string,
    // Using ISO-639-1
    originalLanguage: string,
    adult: boolean,
    genreIds: number[],
    averageRating: number,
    userRatings: UserRatingPair[],
}

export type UserRatingPair = {
    username: string,
    rating?: number,
}
