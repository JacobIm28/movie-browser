import React, { ChangeEvent, useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	CompareMovieModel,
	FiltersModel,
	GetCompareMoviesResponse,
	SortType,
} from "cs-348-project-shared";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import { CompareMovieItem } from "../../components/compare_movie_item/CompareMovieItem";
import "./CompareMoviesPage.scss";
import { ChooseUsernamesSection } from "../../components/choose_usernames_section/ChooseUsernamesSection";
import { TempIdStringPair } from "../../types/TempIdStringPair";
import { FiltersSection } from "../../components/filters_section/FiltersSection";
import { DarkModeTuneFill400, LightModeTuneFill400 } from "../../assets/logos";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { useAppSelector } from "../../store/hooks";
import { RootState } from "../../store";

const CompareMoviesPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetCompareMoviesResponse>([]);
	const [chosenUsernames, setChosenUsernames] = useState<TempIdStringPair[]>([
		{ tempId: 1, value: "" },
		{ tempId: 2, value: "" },
	]);

	const [filters, setFilters] = useState<FiltersModel>({
		sortBy: SortType.Title,
		searchText: "",
		originalLanguages: [],
		adultContent: false,
		minimumRating: undefined,
		minimumVoteCount: undefined,
		minimumPopularity: undefined,
		genres: [],
	});
	const [showFiltersSection, setShowFiltersSection] =
		useState<boolean>(false);

	const [useAdvancedTextSearch, setUseAdvancedTextSearch] =
		useState<boolean>(false);

		const settingsState: SettingsSliceState = useAppSelector(
			(storeState: RootState) => {
				return storeState.settings;
			}
		);

	useEffect((): void => {
		/**
		 * Dummy Data
		 */
		setMovieList([
			{
				id: 603692,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				originalLanguage: "en",
				averageRating: 5,
				userRatings: [
					{
						username: "test user 1",
						rating: 10,
					},
					{
						username: "test user 2",
						rating: undefined,
					},
				],
			},
			{
				id: 603693,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				originalLanguage: "en",
				averageRating: 5,
				userRatings: [
					{
						username: "test user 1",
						rating: 10,
					},
					{
						username: "test user 2",
						rating: 5,
					},
				],
			},
			{
				id: 603694,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				originalLanguage: "en",
				averageRating: 5,
				userRatings: [
					{
						username: "test user 1",
						rating: 10,
					},
					{
						username: "test user 2",
						rating: undefined,
					},
				],
			},
			{
				id: 603695,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				originalLanguage: "en",
				averageRating: 5,
				userRatings: [
					{
						username: "test user 1",
						rating: 10,
					},
					{
						username: "test user 2",
						rating: undefined,
					},
				],
			},
		]);
	}, [currentPage]);

	return (
		<div className="compare-movies-page__div">
			<ChooseUsernamesSection
				usernames={chosenUsernames}
				setUsernames={setChosenUsernames}
			/>

			<div className="search-row__div">
				<input
					className="search-textbox__input"
					type="text"
					value={
						useAdvancedTextSearch
							? `Title: ${filters.searchByTitleText} Original Title: ${filters.searchByOriginalTitleText} Overview: ${filters.searchByOverview}`
							: filters.searchText
					}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						setFilters({
							...filters,
							searchText: e.target.value,
						})
					}
					placeholder="Search Text"
					disabled={useAdvancedTextSearch}
				/>
				<button
					className="show-filters__button"
					onClick={(): void => {
						setShowFiltersSection(!showFiltersSection);
					}}>
					{settingsState.darkmode ? (
						<img
							className="button-icon__img"
							src={DarkModeTuneFill400}></img>
					) : (
						<img
							className="button-icon__img"
							src={LightModeTuneFill400}></img>
					)}
				</button>
			</div>
			{showFiltersSection && (
				<FiltersSection
					filters={filters}
					setFilters={setFilters}
					useAdvancedTextSearch={useAdvancedTextSearch}
					setUseAdvancedTextSearch={setUseAdvancedTextSearch}
				/>
			)}

			<button
				className="search-with-filters__button"
				onClick={(): void =>
					console.log("Should send API request with filters")
				}>
				Apply Filters
			</button>
			<div className="movie-items-container__div">
				{movieList.map(
					(movieElement: CompareMovieModel): ReactElement => {
						return (
							<CompareMovieItem
								movieElement={movieElement}
								key={movieElement.id}
							/>
						);
					}
				)}
			</div>
			<PaginationBar
				numOfPages={10}
				onIndexChange={setCurrentPage}
			/>
		</div>
	);
};

export { CompareMoviesPage };
