# CS348 Project

## Description

Our project uses the movie catalogue from https://developer.themoviedb.org/docs.

Some of the functionalities we would like our app to support is: search for movies, shows or actors by one or more of name, title, director, genre, language, region etc.; to sort movies, shows or actors by rating, year, name, etc.; searches will display all relevant information about a movie or actor; users can sign up and make an account, we will have an additional database to store user information like username, password, age, movies watched, etc.; accounts will use the user’s age and inappropriate movies will not be searchable; users can add movies they have watched and their personal rating; accounts can find most watched or highest rated genre, movie “attributes”, actors, directors, etc. based on movies watched or the ratings given by the user. We hope to come up with more features as we progress with the project.

## Directions to run our application
1. In the root folder, run `npm run do-all`

In the instance of an error, alternative steps are:
1. In the root folder, run:
  - `npm run install-all`
  - `npm run build-all`
  - `npm run link-all`
  - `npm run start-all`

Linking can only be done once, `npm run do-all` and `npm run link-all` will perform the linking process. If these commands are run once, they should not be run again to avoid symlink errors.

### Directions to populate our database

1. Install `node-fetch` and `pg` with:
   `npm i node-fetch@2 --save`
   `npm i pg`

2. Fetch the movies from themoviedb with axios using:

```
const options = {
  method: 'GET',
  url: 'https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1',
  headers: {
      accept: 'application/json',
      Authorization: authCode,
  },
};
```

3. Configure and connect to PostgreSQL database:
```
const Pool = require('pg').Pool
const db = new Pool({
  user: 'Samir2003',
  host: 'ep-fancy-credit-802269.us-east-2.aws.neon.tech',
  database: 'cs348',
  password: 'y0eIPc5FDOVE',
  ssl: true
});
```

4. Create database and movies table:

```
CREATE DATABASE cs348
CREATE TABLE movies (id integer CONSTRAINT firstkey PRIMARY KEY, adult boolean, backdrop_path varchar(255),
                      genre_ids integer[], original_language varchar(255), original_title varchar(255),
                      overview varchar(255), popularity float, poster_path varchar(255), release_date varchar(255),
                      title varchar(255), video boolean, vote_average float, vote_count integer);
```

5. Insert movies into db:

```
movies.forEach(async (movie: IMovie) => {
  let query = `INSERT INTO movies (id, adult, backdrop_path, genre_ids, original_language, original_title, overview, popularity, poster_path, release_date, title, video, vote_average, vote_count) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) ON CONFLICT DO NOTHING;`;

  let values = [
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
```
