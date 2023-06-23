import movieUtils from "./utils/movieUtils";
import db from "./db/db.config";
import { IMovie } from "./types";

export const updateDb = async () => {
  try {
    console.log("Updating database...");
    const movies = await movieUtils.getMovies();

    if (movies) {
      movies.forEach(async (movie: IMovie) => {
        const query = `INSERT INTO movies (id, adult, backdrop_path, genre_ids, original_language, original_title, overview, popularity, poster_path, release_date, title, video, vote_average, vote_count) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) ON CONFLICT DO NOTHING;`;

        const values = [
          movie.id,
          movie.adult,
          movie.backdrop_path,
          movie.genre_ids,
          movie.original_language,
          movie.original_title,
          movie.overview,
          movie.popularity,
          movie.poster_path,
          movie.release_date,
          movie.title,
          movie.video,
          movie.vote_average,
          movie.vote_count
        ];

        await db.query(query, values);
      });
    }
  } catch (err) {
    console.log(err);
  }
};

export default {
  updateDb
};
