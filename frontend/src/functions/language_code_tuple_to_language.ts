import { LanguageTuple } from "./../types/LanguageTuple";

export const languageTupleListToLanguageCodeList = (
	genreTupleList: LanguageTuple[]
): string[] => {
	return genreTupleList.map((languageTupleItem: LanguageTuple): string => {
		return languageTupleToLanguageCode(languageTupleItem);
	});
};

export const languageTupleToLanguageCode = (
	languageTuple: LanguageTuple
): string => {
  if (languageTuple.value === "alpha2") {
    return "en";
  }
	return languageTuple.value;
};
