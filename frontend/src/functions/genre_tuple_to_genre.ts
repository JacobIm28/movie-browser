import { GenreTuple } from "./../types/GenreTuple";

export const genreTupleListToGenre = (
	genreTupleList: GenreTuple[]
): number[] => {
	return genreTupleList.map((genreTupleItem: GenreTuple): number => {
		return genreTupleToGenre(genreTupleItem);
	});
};

export const genreTupleToGenre = (genreTuple: GenreTuple): number => {
	return genreTuple.value;
};
