import { TrendingMovieModel } from "cs-348-project-shared";
import { ReactNode } from "react";

export interface TrendingMovieItemProps {
	movieElement: TrendingMovieModel;
	setMovieElement: (newMovieElement: TrendingMovieModel) => void;
	inputtedKey: string | number;
	children?: ReactNode;
}
