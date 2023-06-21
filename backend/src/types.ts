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
  username: string;
  dateOfBirth: string;
  /*
  Can think about including password if needed otherwise
  we shouldn't be passing around sensitive information anyways
  */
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
