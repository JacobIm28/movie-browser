import db from "./db.config";
import movieUtils from "../utils/movieUtils";

export const createMovieTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE movies (id integer CONSTRAINT firstkey PRIMARY KEY, adult boolean, backdrop_path varchar(255), 
                            genre_ids integer[], original_language varchar(255), original_title varchar(255), 
                            overview varchar(255), popularity float, poster_path varchar(255), release_date varchar(255), 
                            title varchar(255), video boolean, vote_average float, vote_count integer);`
    );
    // let rasdasd = await db.query(`INSERT INTO movies (id, adult , backdrop_path,
    //                                     genre_ids, original_language, original_title,
    //                                     overview , popularity , poster_path , release_date ,
    //                                     title , video , vote_average , vote_count ) VALUES (8, false, 'asd', '[1,2]', 'en', 'original_title', 'overview', 1.0, 'poster_path', '2020-01-01', 'title', false, 1.0, 1);`);
    // await db.query(`DELETE FROM movies`);
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

export const createUserTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE users (uid integer PRIMARY KEY, username varchar(255), email varchar(255), date_of_birth varchar(255), password varchar(255));`
    );
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

export const createReviewTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE reviews (uid integer REFERENCES users(uid), id integer REFERENCES movies(id), rating float, description text, PRIMARY KEY(uid, id));`
    );
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

export const createFavouriteTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE favourites (uid integer REFERENCES users(uid), id integer REFERENCES movies(id), PRIMARY KEY(uid, id));`
    );
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

export default {
  createMovieTable,
  createUserTable,
  createReviewTable,
  createFavouriteTable
};
