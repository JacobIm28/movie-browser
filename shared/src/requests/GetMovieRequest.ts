/**
 * GET /movies?pageNumber={number}&pageSize={number}&sortBy={string}&searchText={string}&adult={true|false}&genreIds={number},{number}&minimumpopularity={number}
 * pageNumber is a string representing the current page number
 * pageSize is a string representing the size of each page (the number of movies per page)
 * sortBy is a string that refers to the SortTypeEnum and indicates how the input should be sorted
 * searchText is a string that should query the title, original title, and overview
 * adult is a string that is either true or false and should check if adult movies can be shown (true -> show adult movies, false -> do not show adult movies)
 * genreIds is a string of comma separated numbers that has the desired genres.
 *   If the list is empty, the query should not filter based on genre (all genres should be shown)
 * minimumpopularity is a string that represents a minimum popularity number. 
 *   If the minimum popularity is -1, then no entries should be filtered based off minimumpopularity (all popularities should be shown)
 */
