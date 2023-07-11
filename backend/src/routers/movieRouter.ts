import {
  MovieModel,
  FiltersModel,
  CompareMovieModel,
  TrendingMovieModel
} from "cs-348-project-shared";
import express from "express";
import {
  getMoviesByUsersComparison,
  getRecommendedMovies,
  getTrendingMovies,
  searchMovies
} from "../utils/movieUtils";
import { RequestWithUser } from "../middleware";

const movieRouter = express.Router();

const parseMovies = (
  movies: any[],
  compare?: boolean,
  trending?: boolean
): MovieModel[] | CompareMovieModel[] | TrendingMovieModel[] => {
  if (movies && !compare && !trending) {
    movies.forEach((movie: any) => {
      movie.personalRating = movie?.rating;
      movie.averageRating = movie?.vote_average;
      movie.posterUrl = `https://image.tmdb.org/t/p/original${movie.poster_path}`;
      movie.originalTitle = movie.original_title;
      movie.originalLanguage = movie.original_language;
      movie.genreIds = movie.genre_ids;
      movie.favourite = !!movie?.uid;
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
  } else if (movies && compare) {
    movies.forEach((movie: any) => {
      movie.averageRating = movie.vote_average || 0;
      movie.posterUrl = `https://image.tmdb.org/t/p/original${movie.poster_path}`;
      movie.originalTitle = movie.original_title;
      movie.originalLanguage = movie.original_language;
      movie.genreIds = movie.genre_ids;
      movie.userRatings = movie.user_ratings;
      delete movie.vote_average;
      delete movie.poster_path;
      delete movie.original_title;
      delete movie.original_language;
      delete movie.genre_ids;
      delete movie.vote_count;
      delete movie.release_date;
      delete movie.video;
      delete movie.backdrop_path;
      delete movie.user_ratings;
    });
    return movies;
  } else if (movies && trending && !compare) {
    movies.forEach((movie: any) => {
      movie.popularityScore = movie.popularity_score;
      movie.averageRating = movie?.vote_average;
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
      delete movie.popularity_score;
    });
    return movies;
  } else {
    return [];
  }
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

movieRouter.get("/compare", async (req, res) => {
  try {
    if (typeof req.query.userId == "string") {
      const userId = req.query.userId;
      const users = req.query.usernames;
      const filters: FiltersModel = await JSON.parse(
        typeof req.query.filters == "string" ? req.query.filters : "{}"
      );
      const movies = await getMoviesByUsersComparison(users as string[], filters, userId as string);
      res.status(200).json(parseMovies(movies, true));
    } else {
      res.status(400).json({ error: "Invalid query parameters" });
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

movieRouter.get("/trending", async (req, res) => {
  try {
    if (typeof req.query.uid == "string") {
      const movies = await getTrendingMovies(req.query.uid);
      res.status(200).json(parseMovies(movies, false, true));
    }
  } catch (err) {
    res.status(500).send(err);
  }
});

movieRouter.get("/", async (req, res) => {
  try {
    if (
      typeof req.query.pageNumber == "string" &&
      typeof req.query.pageSize == "string" &&
      typeof req.query.filters == "string"
    ) {
      const pageNum: number = parseInt(req.query.pageNumber);
      const pageSize: number = parseInt(req.query.pageSize);
      const filters: FiltersModel = await JSON.parse(req.query.filters);
      const movies = await searchMovies(pageNum, pageSize, filters, req.user?.uid || null);
      const parsedMovies = parseMovies(movies);
      res.status(200).send(parsedMovies);
    } else {
      throw new Error("Invalid query parameters");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

export { movieRouter };
