import { GenreTuple } from "../types/GenreTuple";
import { genreToStringMap } from "./genre_to_string_map";

export const genreToStringTuple = (genre: number) => {
	return { value: genre, label: genreToStringMap.get(genre) };
};

export const genreListToStringTuple = (genreList: number[]) => {
	return genreList.map((genreItem: number): GenreTuple => {
		return genreToStringTuple(genreItem);
	});
};
