import { GetTrendingMovieResponse } from './responses/GetTrendingMovieResponse';
import { GetTrendingMovieCountResponse } from './responses/GetTrendingMovieCountResponse';
import { TrendingMovieModel } from './models/TrendingMovieModel';
import { GetCompareMoviesCountResponse } from './responses/GetCompareMoviesCountResponse';
import { GetRecommendedMovieCountResponse } from './responses/GetRecommendedMovieCountResponse';
import { GetCurrentUserResponse } from './responses/GetCurrentUserResponse';
import { GetMovieCountResponse } from './responses/GetMovieCountResponse';
import { GetRecommendedMovieResponse } from './responses/GetRecommendedMovieResponse';
import { MovieModel } from './models/MovieModel';
import { FiltersModel } from './models/FiltersModel';
import { UserDetails } from './models/UserDetails';
import { GetMovieResponse } from './responses/GetMovieResponse';
import { PostCreateAccountRequest } from './requests/PostCreateAccountRequest';
import { PostLoginRequest } from './requests/PostLoginRequest';
import { SortType } from './enums/SortTypeEnum';
import { PostLoginResponse } from './responses/PostLoginResponse';
import { PostCreateAccountResponse } from './responses/PostCreateAccountResponse';
import { PutUpdateMovieRatingRequest } from './requests/PutUpdateMovieRatingRequest';
import { CompareMovieModel, UserRatingPair } from './models/CompareMovieModel';
import { GetCompareMoviesResponse } from './responses/GetCompareMoviesResponse';
import { CompareMovieOptionsModel } from './models/CompareMovieOptionsModel';

export type { PostCreateAccountRequest };
export type { PostLoginRequest };
export type { PutUpdateMovieRatingRequest };

export type { GetMovieResponse };
export type { GetRecommendedMovieResponse };
export type { PostLoginResponse };
export type { PostCreateAccountResponse };
export type { GetMovieCountResponse };
export type { GetCurrentUserResponse };
export type { GetCompareMoviesResponse };
export type { GetCompareMoviesCountResponse };
export type { GetRecommendedMovieCountResponse };
export type { GetTrendingMovieCountResponse };
export type { GetTrendingMovieResponse };

export type { MovieModel };
export type { FiltersModel };
export type { UserDetails };
export type { CompareMovieModel };
export type { UserRatingPair };
export type { CompareMovieOptionsModel };
export type { TrendingMovieModel };

export { SortType };
