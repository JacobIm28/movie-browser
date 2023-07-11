import axios from "axios";
import db from "../db/db.config";
import { FiltersModel } from "cs-348-project-shared";
import { columnNames } from "../db/models/filter.model";
import * as types from "../types";

//Returns a list of movies from the movie database
export async function getMovies(): Promise<any> {
  try {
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
    const movies = [...response.data.results];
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

//Returns a movie with id from our dataset
export async function getRecommendedMovies(userid: string): Promise<any> {
  try {
    //Need to user from User table by using user.username and then need to find all the reviews in review table that has username = user.username and check the movie id and then find all the movies that have the same genre as the movie id and then return the top 100 movies
    const query = `
    WITH user_reviews AS (
      SELECT r.uid, r.id, r.rating, m.genre_ids
      FROM Users u
      JOIN Reviews AS r ON u.uid = r.uid
      JOIN Movies AS m ON r.id = m.id
      WHERE u.uid = ${userid}
    ),
    genre_movie_ids AS (
      SELECT DISTINCT unnest(ur.genre_ids) AS genre_id
      FROM user_reviews AS ur
    ),
    same_genre_movies AS (
      SELECT DISTINCT m.*
      FROM genre_movie_ids AS gmi
      JOIN Movies AS m ON gmi.genre_id = ANY(m.genre_ids)
      WHERE NOT EXISTS (
        SELECT * 
        FROM user_reviews ur
        WHERE ur.id = m.id
        LIMIT 1
      )
    ),
    revised_movies AS (
      SELECT DISTINCT sm.*, r.rating, (f.uid IS NOT NULL) AS favourite
      FROM same_genre_movies AS sm
      LEFT OUTER JOIN Reviews AS r ON sm.id = r.id AND r.uid = ${userid}
      LEFT OUTER JOIN Favourites AS f ON sm.id = f.id AND f.uid = ${userid}
    )
    SELECT * FROM revised_movies LIMIT 100;
    `;
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

export async function getMoviesByUsersComparison(
  users: string[],
  filters: FiltersModel,
  uid: string
): Promise<any> {
  try {
    let filterCondition = undefined;
    if (filters !== undefined) {
      filterCondition = Object.keys(filters)
        .map((key) => {
          return toQueryString("revised_movies", key, filters[key as keyof typeof filters]);
        })
        .filter((el) => el)
        .join(" AND ");
    }
    if (users.length < 1) {
      return [];
    }
    const query = ` 
    WITH same_movies AS (
      SELECT m.*, r.uid, r.rating, username
      FROM reviews r
      FULL OUTER JOIN users u ON u.uid = r.uid 
      FULL OUTER JOIN movies m ON m.id = r.id 
      WHERE u.username = ANY(ARRAY[${users.map((user) => `'${user}'`)}])
    ),
    filtered_movies AS (
    SELECT DISTINCT ON (id) id, adult, backdrop_path, genre_ids, original_language, original_title, overview, popularity, poster_path, release_date, title, video, vote_average, vote_count, ARRAY(SELECT DISTINCT ARRAY[username, CAST(rating AS VARCHAR)] FROM same_movies sm WHERE sm.id = m.id GROUP BY username, rating) AS user_ratings
    FROM same_movies m
    WHERE id IN (
      SELECT id from same_movies 
      GROUP BY id
      HAVING count(*) > 1
    )),
    revised_movies AS (
          SELECT DISTINCT fm.*, (f.uid IS NOT NULL) AS favourite
          FROM filtered_movies AS fm
          LEFT OUTER JOIN Reviews AS r ON fm.id = r.id AND r.uid = 62993
          LEFT OUTER JOIN Favourites AS f ON fm.id = f.id AND f.uid = 62993
    )
    SELECT * FROM revised_movies ` +
      (filterCondition ? `WHERE ${filterCondition} ` : "") +
      `LIMIT 100;`;
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

//Searches for movies based on filter parameters
export async function searchMovies(
  pageNumber: number,
  pageSize: number,
  filters: FiltersModel,
  uid: number | null
): Promise<any> {
  try {
    const filterCondition = Object.keys(filters)
      .map((key) => {
        return toQueryString("movies", key, filters[key as keyof typeof filters]);
      })
      .filter((el) => el)
      .join(" AND ");

    const sortByMap = {
      Title: "title",
      Popularity: "popularity",
      Rating: "vote_average"
    };

    const query = `SELECT movies.* ${uid ? `,reviews.uid, reviews.rating, reviews.description` : ''} 
                          FROM ${uid ? `(movies LEFT OUTER JOIN favourites ON movies.id = favourites.id AND favourites.uid = ${uid}) 
                                         LEFT OUTER JOIN reviews ON movies.id = reviews.id AND reviews.uid = ${uid}` : 
                                        `movies`}
                          WHERE ${filterCondition} ORDER BY movies.${sortByMap[filters.sortBy]} DESC 
                          LIMIT ${pageSize} OFFSET ${pageNumber * pageSize} ROWS;`;
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

export async function getTrendingMovies(): Promise<any>{
  try {
    let query = `
    CREATE OR REPLACE VIEW most_popular_movies AS
    SELECT m.*, COUNT(r.uid) + COUNT(f.uid) AS popularity_score
    FROM movies m
    LEFT JOIN reviews r ON m.id = r.id
    LEFT JOIN favourites f ON m.id = f.id
    GROUP BY m.id
    ORDER BY popularity_score DESC;
    `;
    await db.query(query);
    query = `SELECT * FROM most_popular_movies LIMIT 100;`;
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

const toQueryString = (
  tableName: string,
  filter: string,
  value: number | string | boolean | number[] | string[] | undefined
): string => {
  if (filter == "searchByTitleText" || filter == "searchByOriginalTitleText") {
    return `(${columnNames[filter]} = ${value} OR ${columnNames[filter]} = ${value})`;
  } else if (filter == "searchText" && typeof value == "string" && value.length > 0) {
    return `(LOWER(${tableName}.title) LIKE '%${value.toLowerCase()}%')`;
  } else if (filter == "searchByOverview" && typeof value == "string" && value.length > 0) {
    return `(LOWER(${tableName}.overview) LIKE '%${value.toLowerCase()}%')`;
  } else if (filter == "adultContent" && value == false) {
    return `${columnNames[filter]} = '${value}'`;
  } else if (filter == "originalLanguages" && typeof value == "object" && value.length > 0) {
    return `(SELECT ${tableName}.original_language = ANY('{${value}}'))`;
  } else if (
    filter == "minimumRating" ||
    filter == "minimumVoteCount" ||
    filter == "minimumPopularity"
  ) {
    return `${columnNames[filter]} >= ${value}`;
  } else if (filter == "genres" && typeof value == "object" && value.length > 0) {
    return `${tableName}.genre_ids && ARRAY[${value}]`;
  }

  return "";
};

export default {
  getMovies,
  getMovieByIdFromDB,
  searchMovies,
  getMoviesByUsersComparison,
  getRecommendedMovies,
  getTrendingMovies,
};
