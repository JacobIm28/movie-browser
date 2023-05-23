import db from './db.config';
import MovieController from '../controllers/MovieController';

export const createMovieTable = async () => {
  try {
    let results = await db.query(
      `CREATE TABLE movies (id integer CONSTRAINT firstkey PRIMARY KEY, adult boolean, backdrop_path varchar(255), 
                            genre_ids integer[], original_language varchar(255), original_title varchar(255), 
                            overview varchar(255), popularity float, poster_path varchar(255), release_date varchar(255), 
                            title varchar(255), video boolean, vote_average float, vote_count integer);`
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
