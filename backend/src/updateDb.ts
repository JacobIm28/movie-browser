import MovieController from "./controllers/MovieController";
import db from "./db/db.config";
import { IMovie } from "./types";
import { Response } from "express";
import express from "express";

const pg = require("pg");

export const updateDb = async () => {
  try {
    let movies = await MovieController["/movies"].get();
    console.log(movies);

    if (movies) {
      movies.forEach(async (movie: IMovie) => {
        let qu = `INSERT INTO movies (id, adult, backdrop_path, genre_ids, original_language, original_title, overview, popularity, poster_path, release_date, title, video, vote_average, vote_count) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) ON CONFLICT DO NOTHING;`;

        let values = [
          movie.id,
          movie.adult,
          movie.backdrop_path,
          movie.genre_ids,
          movie.original_language,
          movie.original_title,
          movie.overview.substring(0, 20),
          movie.popularity,
          movie.poster_path,
          movie.release_date,
          movie.title,
          movie.video,
          movie.vote_average,
          movie.vote_count
        ];

        await db.query(qu, values);
      });
    }
  } catch (err) {
    console.log("caught error", err);
  }
};

export default {
  updateDb
};
