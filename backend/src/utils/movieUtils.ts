import axios from "axios";
const authCode = process.env.MOVIE_DB_AUTH_CODE;
import db from "../db/db.config";

//Returns a list of movies from the movie database
export async function getMovies(): Promise<any> {
  try {
    console.log("Getting movies...");
    const options = {
      method: "GET",
      url: "https://api.themoviedb.org/3/discover/movie?include_adult=true&include_video=false&language=en-US&page=1&sort_by=popularity.desc",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MTZkZmE4MjhhMzMwYWMwN2M1NzgxOTQzZGVkMjQxZSIsInN1YiI6IjY0NmE3NWMwMzNhMzc2MDE1OGRhNTE1YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.tK2udOlPyClGoNtn_RvZOFWJtg_6uLrXrBPgy0DB_tQ"
      }
    };
    const response = await axios(options);
    let movies = [...response.data.results];
    for (let i = 2; i <= 499; i++) {
      options.url = `https://api.themoviedb.org/3/discover/movie?include_adult=true&include_video=false&language=en-US&page=${i}&sort_by=popularity.desc`;
      const resp = await axios(options);
      movies.push(resp.data.results);
    }
    return movies.flat(2);
  } catch (err) {
    return err;
  }
}

//Returns a movie with id from the movie database
export async function getMovieById(id: number): Promise<any> {
  try {
    console.log("Fetching movie...");
    const options = {
      method: "GET",
      url: `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MTZkZmE4MjhhMzMwYWMwN2M1NzgxOTQzZGVkMjQxZSIsInN1YiI6IjY0NmE3NWMwMzNhMzc2MDE1OGRhNTE1YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.tK2udOlPyClGoNtn_RvZOFWJtg_6uLrXrBPgy0DB_tQ"
      }
    };
    return await axios(options);
  } catch (err) {
    return err;
  }
}

//Returns a movie with id from our dataset
export async function getMovieByIdFromDB(id: number): Promise<any> {
  try {
    const query = `SELECT * FROM movies WHERE id = ${id}`;
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

export default {
  getMovies,
  getMovieById,
  getMovieByIdFromDB
};
