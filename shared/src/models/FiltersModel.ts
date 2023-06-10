import { SortType } from "../enums/SortTypeEnum";

export interface FiltersModel {
    sortBy: SortType;
    searchText: string;
    adultContent: boolean;
    originalLanguages: string[];
    minimumRating: number;
    minimumPopularity: number;
    genres: number[];
};
