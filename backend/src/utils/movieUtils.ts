import axios from "axios";
import db from "../db/db.config";
import { FiltersModel } from "cs-348-project-shared";
import { columnNames } from "../db/models/filter.model";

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
    ),
    revised_movies AS (
      SELECT DISTINCT sm.*, r.rating, (f.uid IS NOT NULL) AS favourite
      FROM same_genre_movies AS sm
      LEFT OUTER JOIN Reviews AS r ON sm.id = r.id AND r.uid = ${userid}
      LEFT OUTER JOIN Favourites AS f ON sm.id = f.id AND f.uid = ${userid}
    )
    SELECT * FROM revised_movies LIMIT 100;`;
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
    const query =
      `WITH target_users AS (
      SELECT uid, username
      FROM users
      WHERE username = ANY(ARRAY[${users.map((user) => `'${user}'`)}])
    ),
    common_movies AS (
      SELECT r.id
      FROM reviews r
      JOIN target_users u ON u.uid = r.uid
      GROUP BY r.id
      HAVING COUNT(*) > 1
    ),
    movie_ratings AS (
      SELECT m.*, r.uid, r.rating, u.username
      FROM common_movies cm
      JOIN reviews r ON r.id = cm.id
      JOIN target_users u ON u.uid = r.uid
      JOIN movies m ON m.id = cm.id
    ),
    aggregated_movies AS (
      SELECT
        id, adult, backdrop_path, genre_ids, original_language, original_title,
        overview, popularity, poster_path, release_date, title, video, vote_average, vote_count,
        jsonb_agg(jsonb_build_object('username', username, 'rating', rating)) AS user_ratings
      FROM movie_ratings
      GROUP BY
        id, adult, backdrop_path, genre_ids, original_language, original_title,
        overview, popularity, poster_path, release_date, title, video, vote_average, vote_count
    ),
    revised_movies AS (
      SELECT DISTINCT ON(am.id)
        am.*,
        (f.uid = ${uid}) AS favourite
      FROM aggregated_movies am
      LEFT OUTER JOIN favourites f ON am.id = f.id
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

    const query = `SELECT movies.* ${
      uid
        ? `, reviews.rating, reviews.description, favourites.uid, (favourites.uid = ${uid}) as favourite`
        : ""
    } 
                          FROM ${
                            uid
                              ? `(movies LEFT OUTER JOIN favourites ON movies.id = favourites.id AND favourites.uid = ${uid}) 
                                         LEFT OUTER JOIN reviews ON movies.id = reviews.id AND reviews.uid = ${uid}`
                              : `movies`
                          }
                          WHERE ${filterCondition} ORDER BY movies.${
      sortByMap[filters.sortBy]
    } DESC 
                          LIMIT ${pageSize} OFFSET ${pageNumber * pageSize} ROWS;`;
    console.log(query);
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

export async function getTrendingMovies(uid: string): Promise<any> {
  try {
    let query = `
    CREATE OR REPLACE VIEW most_popular_movies AS
    SELECT * FROM 
    (
      SELECT DISTINCT ON (m.id) m.*, (f.uid = ${uid}) AS favourite, (COUNT(DISTINCT r.uid) + COUNT(DISTINCT f.uid)) AS popularity_score
      FROM movies m
      NATURAL JOIN favourites f
      LEFT OUTER JOIN reviews r ON m.id = r.id
      GROUP BY m.id, f.uid
      ORDER BY m.id, popularity_score DESC
      LIMIT 100
    ) AS mpm
    ORDER BY popularity_score DESC;
    `;
    await db.query(query);

    query = `SELECT * FROM most_popular_movies;`;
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
    return `(LOWER(${tableName}.${columnNames[filter]}) LIKE '%${value}%' OR LOWER(${tableName}.${columnNames[filter]}) LIKE '%${value}%')`;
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
  getTrendingMovies
};
