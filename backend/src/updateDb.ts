import MovieController from "./controllers/MovieController";
import db from "./db/db.config";
import { IMovie } from "./types";
import { Response } from "express";
import express from "express";

const pg = require("pg");

export const updateDb = async () => {
  try {
    console.log("Updating db");
    let movies = await MovieController["/movies"].get();
    // console.log(movies);

    movies.results.forEach(async (movie: IMovie) => {
      let q = `INSERT INTO movies (id, adult , backdrop_path,
        genre_ids, original_language, original_title,
        overview , popularity , poster_path , release_date ,
        title , video , vote_average , vote_count ) VALUES (${movie.id}, ${movie.adult} , '${movie.backdrop_path}',
          '${JSON.stringify(movie.genre_ids)}', '${movie.original_language}', '${movie.original_title}',
          '${movie.overview.substring(0, 20)}' , ${movie.popularity} , '${movie.poster_path}' , '${movie.release_date}' ,
          '${movie.title}' , ${movie.video}, ${movie.vote_average}, ${movie.vote_count})`;
      // let j = `INSERT INTO movies(id, adult , backdrop_path, 
      //   genre_ids, original_language, original_title, 
      //   overview , popularity , poster_path , release_date , 
      //   title , video , vote_average , vote_count ) VALUES (447277, false , '/pbMbDlOAkVuvnxovBA2ENin59xH.jpg', 
      //     '[12,10751,14,10749]', 'en', 'The Little Mermaid', 
      //     'bout the world beyond the semakes a deal withultimately places her life – and her father’s crown – in jeopardy.' , 594.907 , '/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg' , '2023-05-18' , 
      //     'The Little Mermaid' , false, 6, 29)`;
      console.log(q);
      let res = await db.query(q);
      console.log(res);
    });

    let all = await db.query(`SELECT * FROM movies`);
    console.log(all);

    // let query = await db.movies.insert(movies).toQuery();
    // console.log(query);
    // let { rows } = await db.query(query);
    // console.log(rows);
  } catch (err) {}
};

export default {
  updateDb
};
