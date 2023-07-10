import { FiltersModel, MovieModel } from "cs-348-project-shared";
import express from "express";
import { searchMovies } from "../utils/movieUtils";

const movieRouter = express.Router();

const parseMovies = (movies: any[]): MovieModel[] => {
  if (movies) {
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
  } else {
    return [];
  }
};

movieRouter.get("/", async (req, res) => {
  try {
    if (
      typeof req.query.pageNumber == "string" &&
      typeof req.query.pageSize == "string" &&
      typeof req.query.filters == "string" &&
      typeof req.query.uid == "string"
    ) {
      const uid: number = parseInt(req.query.uid);
      const pageNum: number = parseInt(req.query.pageNumber);
      const pageSize: number = parseInt(req.query.pageSize);
      const filters: FiltersModel = await JSON.parse(req.query.filters);

      const movies = await searchMovies(uid, pageNum, pageSize, filters);
      const parsedMovies = parseMovies(movies);

      res.status(200).send(parsedMovies);
    } else {
      throw new Error("Invalid query parameters");
    }
  } catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
});

export { movieRouter };
