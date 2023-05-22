import db from './db.config';
import MovieController from '../controllers/MovieController';

export const createMovieTable = async () => {
  try {
    let results = await db.query(
      `CREATE TABLE IF NOT EXISTS movies (id SERIAL PRIMARY KEY, adult BOOLEAN, backdrop_path VARCHAR(255), 
                            genre_ids VARCHAR(255), original_language VARCHAR(255), original_title VARCHAR(255), 
                            overview VARCHAR(255), popularity FLOAT, poster_path VARCHAR(255), release_date DATE, 
                            title VARCHAR(255), video BOOLEAN, vote_average FLOAT, vote_count INT)`
    );
    // let rasdasd = await db.query(`INSERT INTO movies (id, adult , backdrop_path, 
    //                                     genre_ids, original_language, original_title, 
    //                                     overview , popularity , poster_path , release_date , 
    //                                     title , video , vote_average , vote_count ) VALUES (8, false, 'asd', '[1,2]', 'en', 'original_title', 'overview', 1.0, 'poster_path', '2020-01-01', 'title', false, 1.0, 1);`);
    await db.query(`DELETE FROM movies`);
    // console.log(rasdasd);
    let resukt = await MovieController['/movies'].get();
    // console.log(resukt);
    let all = await db.query(`SELECT * FROM movies`);
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

export default {
  createMovieTable
};
