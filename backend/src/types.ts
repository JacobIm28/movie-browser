export interface Idb {
  Sequelize?: any;
  sequelize?: any;
  movies?: any;
}

export interface IMovie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: Date;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface IUser {
  uid: number;
  username: string;
  email: string;
  date_of_birth: string;
  password: string;
}

export interface IReview {
  uid: number;
  id: number;
  rating: number;
  description: string;
}

export interface IFavourite {
  uid: number;
  id: number;
}

export interface IReview {
  id: number;
  uid: number;
  rating: number;
  description: string;
}

export interface IFavourite {
  uid: number;
  id: number;
}
