import { SortType } from "../enums/SortTypeEnum";

export interface FiltersModel {
    sortBy: SortType;
    searchText: string;
    adultContent: boolean;
    minimumPopularity: number;
    genres: number[];
};
