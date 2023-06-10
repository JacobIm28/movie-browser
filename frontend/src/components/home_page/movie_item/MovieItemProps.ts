import { GetMovieResponseItem } from "cs-348-project-shared";
import { ReactNode } from "react";

export interface MovieItemProps {
	movieElement: GetMovieResponseItem;
	setMovieElement: (newMovieElement: GetMovieResponseItem) => void;
	key: React.Key;
	children?: ReactNode;
}
