import { LanguageTuple } from "./../types/LanguageTuple";
import { languageCodeToNameMap } from "./language_code_to_name_map";

export const languageCodeToLanguageTuple = (languageCode: string) => {
	return {
		value: languageCode,
		label: languageCodeToNameMap.get(languageCode),
	};
};

export const languageCodeToLanguageLabel = (languageCode: string) => {
  return languageCodeToNameMap.get(languageCode);
};

export const languageCodeListToLanguageTupleList = (
	languageCodeList: string[]
) => {
	return languageCodeList.map((languageCodeItem: string): LanguageTuple => {
		return languageCodeToLanguageTuple(languageCodeItem);
	});
};
