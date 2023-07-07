/**
 * PUT /movie/updateRating
 */
export type PutUpdateMovieRatingRequest = {
    id: number,
    rating: number | null,
};
