import { SortType } from '../enums/SortTypeEnum';

export interface FiltersModel {
  sortBy: SortType;
  searchText?: string;
  searchByTitleText?: string;
  searchByOriginalTitleText?: string;
  searchByOverview?: string;
  adultContent: boolean;
  originalLanguages: string[];
  minimumRating?: number;
  minimumPopularity?: number;
  minimumVoteCount?: number;
  genres: number[];
}
