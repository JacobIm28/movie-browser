import { MovieModel, TrendingMovieModel } from "cs-348-project-shared";
import { ReactNode } from "react";

export interface MovieItemProps {
	movieElement: MovieModel;
	setMovieElement: (newMovieElement: MovieModel) => void;
	inputtedKey: string | number;
	children?: ReactNode;
  popularityScore?: number;
}
