import { GenreTuple } from "../types/GenreTuple";
import { genreToStringMap } from "./genre_to_string_map";

export const genreToGenreTuple = (genre: number) => {
	return { value: genre, label: genreToStringMap.get(genre) };
};

export const genreListToGenreTupleList = (genreList: number[]) => {
	return genreList.map((genreItem: number): GenreTuple => {
		return genreToGenreTuple(genreItem);
	});
};
