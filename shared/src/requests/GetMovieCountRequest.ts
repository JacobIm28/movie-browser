/**
 * GET /movies/count?searchText={string}&adult={true|false}&genreIds={number},{number}&minimumpopularity={number}
 * searchText is a string that should query the title, original title, and overview
 * adult is a string that is either true or false and should check if adult movies can be shown (true -> show adult movies, false -> do not show adult movies)
 * genreIds is a string of comma separated numbers that has the desired genres.
 *   If the list is empty, the query should not filter based on genre (all genres should be shown)
 * minimumpopularity is a string that represents a minimum popularity number. 
 *   If the minimum popularity is -1, then no entries should be filtered based off minimumpopularity (all popularities should be shown)
 */
