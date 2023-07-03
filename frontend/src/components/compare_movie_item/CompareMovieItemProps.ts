import { CompareMovieModel } from "cs-348-project-shared";
import { ReactNode } from "react";

export interface CompareMovieItemProps {
	movieElement: CompareMovieModel;
	children?: ReactNode;
}
