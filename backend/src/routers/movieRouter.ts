import { MovieModel } from "cs-348-project-shared";
import express from "express";
import { getRecommendedMovies } from "../utils/movieUtils";

const movieRouter = express.Router();

const parseMovies = (movies: any[]): MovieModel[] => {
    movies.forEach((movie: any) => {
      movie.personalRating = movie.rating || -1;
      movie.averageRating = movie.vote_average || 0;
      movie.posterUrl = `https://image.tmdb.org/t/p/original${movie.poster_path}`;
      movie.originalTitle = movie.original_title;
      movie.originalLanguage = movie.original_language;
      movie.genreIds = movie.genre_ids;
      delete movie.vote_average;
      delete movie.poster_path;
      delete movie.original_title;
      delete movie.original_language;
      delete movie.genre_ids;
      delete movie.vote_count;
      delete movie.release_date;
      delete movie.video;
      delete movie.backdrop_path;
    });
    return movies;
  };

movieRouter.get("/recommended", async (req, res) => {
    try {
        const userId = req.query.userId;
        const movies = await getRecommendedMovies(userId as string);
        res.status(200).json(parseMovies(movies));
    } catch (err) {
        res.status(500).json({ error: err });
    }
});

export { movieRouter };