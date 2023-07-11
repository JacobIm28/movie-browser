/*
 * Feature 1: Create Account + Login + Update password
 */
 
INSERT INTO users ("uid", "username", "email", "date_of_birth", "password")
	VALUES (2, 'xx_gamer_xx', 'john.smith@yahoo.ca', 'a1b2c3d4e5f6', '1998-09-18');

SELECT *
FROM users
WHERE username='user1' AND password='password';

UPDATE Users
	SET password = 'password'
	WHERE email = 'user1';

/*
 * Feature 2: Search for movies/shows
 */

-- Filter by vote count and average
SELECT *
	FROM movies m
	WHERE m.vote_count > 100 AND m.vote_average > 8
	ORDER BY m.vote_average DESC
	LIMIT 50;

-- Filter by genre ids and overview
SELECT * 
FROM Movies
WHERE Movies.genre_ids && ARRAY[28, 10752] AND 
   LOWER(Movies.overview) LIKE '%gold%';
 
/*
 * Feature 3: Adding favourite movies + Rating
 */

-- Adding reviews
INSERT INTO reviews("uid", "id", "rating", "description") VALUES (2, 5, 9, 'Great movie');

-- Deleting reviews
DELETE FROM reviews WHERE uid=2 AND id=5;

-- Updating reviews
UPDATE reviews
	SET rating = 7
	WHERE uid = 2 AND id = 5;

-- Getting reviews
SELECT r.rating, m.*
FROM reviews r, movies m
	WHERE 
		m.id = r.id AND
		r.uid = 2 AND
		80 = ANY(m.genre_ids) AND
		m.vote_average > 1
ORDER BY original_title ASC;

/*
 * Feature 4: Compare watched movies with other profiles
 */

-- Compare 2 or more users
SELECT Movies.original_title, U1.rating AS User1_Rating, U2.rating AS User2_Rating, U3.rating AS User3_Rating
FROM Reviews AS U1 
FULL OUTER JOIN Reviews AS U2 ON U1.id = U2.id
FULL OUTER JOIN Reviews AS U3 ON U1.id = U3.id
JOIN Movies ON Movies.id = U1.id
WHERE U1.uid = 10
      AND U2.uid = 2
      AND U3.uid = 3
      AND adult = false;

-- Compare users by only movies all selected users have watched
SELECT Movies.original_title, U1.rating AS User1_Rating, U2.rating AS User2_Rating, U3.rating AS User3_Rating
FROM Reviews AS U1 
JOIN Reviews AS U2 ON U1.id=U2.id
JOIN Reviews AS U3 ON U1.id = U3.id
JOIN Movies ON Movies.id=U1.id
WHERE U1.uid=10
      AND U2.uid=2
      AND U3.uid = 3
      AND original_language = 'fi';

/*
 * Feature 5: Find “recommended” movies
 */
 
WITH user_reviews AS (
	SELECT r.uid, r.id, r.rating, m.genre_ids
	FROM users u, reviews r, movies m
		WHERE 
			u.uid = r.uid AND
	 		r.id = m.id AND
			u.uid = 2
    ),
    genre_movie_ids AS (
      SELECT DISTINCT unnest(ur.genre_ids) AS genre_id
      FROM user_reviews AS ur
    ),
    same_genre_movies AS (
      SELECT DISTINCT m2.*
      FROM genre_movie_ids AS gmi
      JOIN Movies AS m2 ON gmi.genre_id = ANY(m2.genre_ids)
      WHERE NOT EXISTS (
        SELECT * 
        FROM user_reviews ur
        WHERE ur.id = m2.id
        LIMIT 1
      )
    )
    SELECT * FROM same_genre_movies;

/*
 * Feature 6: Find "Trending Movies"
 */
 
CREATE OR REPLACE VIEW most_popular_movies AS
	SELECT m.*, 
       (SELECT COUNT(DISTINCT r.uid) FROM reviews r WHERE m.id = r.id) +
       (SELECT COUNT(DISTINCT f.uid) FROM favourites f WHERE m.id = f.id) AS popularity_score
	FROM movies m
		ORDER BY popularity_score DESC
		LIMIT 100;

SELECT * FROM most_popular_movies;
