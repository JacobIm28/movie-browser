import db from "./db.config";

export const setupDb = async () => {
  try {
    await createTables();
    await addConstraints();
  } catch (err) {
    console.log(err);
  }
};

const createTables = async () => {
  let result = await db.query(
    `SELECT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'movies');`
  );
  if (!result.rows[0].exists) {
    console.log("Creating movie table");
    createMovieTable();
  }

  result = await db.query(
    `SELECT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'users');`
  );
  if (!result.rows[0].exists) {
    console.log("Creating user table");
    createUserTable();
  }

  result = await db.query(
    `SELECT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'tokens');`
  );
  if (!result.rows[0].exists) {
    console.log("Creating token table");
    createTokenTable();
  }

  result = await db.query(
    `SELECT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'reviews');`
  );
  if (!result.rows[0].exists) {
    console.log("Creating reviews table");
    createReviewTable();
  }

  result = await db.query(
    `SELECT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'favourites');`
  );
  if (!result.rows[0].exists) {
    console.log("Creating favourites table");
    createFavouriteTable();
  }
};

const createMovieTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE movies (id integer CONSTRAINT firstkey PRIMARY KEY, adult boolean, backdrop_path varchar(255), 
                            genre_ids integer[], original_language varchar(255), original_title varchar(255), 
                            overview varchar(255), popularity float, poster_path varchar(255), release_date varchar(255), 
                            title varchar(255), video boolean, vote_average float, vote_count integer);`
    );
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

const createUserTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE users (uid integer PRIMARY KEY, username varchar(255) UNIQUE, email varchar(255) UNIQUE, date_of_birth char(10), password varchar(255));`
    );
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

const createTokenTable = async () => {
  try {
    const results = await db.query(
      `CREATE TABLE tokens (token varchar(255) PRIMARY KEY, uid integer REFERENCES users(uid));`
    );
    return results.rows;
  } catch (err) {
    console.log(err);
    return err;
  }
};

const createReviewTable = async () => {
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

const createFavouriteTable = async () => {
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

const addConstraints = async () => {
  try {
    let result = await db.query(
      `SELECT EXISTS (SELECT FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS WHERE CONSTRAINT_NAME='non_negative_voting');`
    );
    if (!result.rows[0].exists) {
      const nonNegConstraintMovies =
        "ALTER TABLE movies ADD CONSTRAINT non_negative_voting CHECK (vote_count >= 0 AND popularity >= 0 AND vote_average >= 0);";
      await db.query(nonNegConstraintMovies);
    }

    result = await db.query(
      `SELECT EXISTS (SELECT FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS WHERE CONSTRAINT_NAME='non_negative_rating');`
    );
    if (!result.rows[0].exists) {
      const nonNegConstraintReviews =
        "ALTER TABLE reviews ADD CONSTRAINT non_negative_rating CHECK (rating >= 0 AND rating <= 10);";
      await db.query(nonNegConstraintReviews);
    }
  } catch (err) {
    console.log(err);
    return err;
  }
};

export default {
  setupDb
};
