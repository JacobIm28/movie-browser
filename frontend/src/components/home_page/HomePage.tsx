import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	useEffect,
	useState,
} from "react";
import {
	FiltersModel,
	GetMovieResponse,
	SortType,
} from "cs-348-project-shared";
import { GetMovieResponseItem } from "cs-348-project-shared";
import { PaginationBar } from "./pagination_bar/PaginationBar";
import { FiltersSection } from "./filters_section/FiltersSection";
import { MovieItem } from "./movie_item/MovieItem";
import "./HomePage.scss";
import { DarkModeTuneFill400, LightModeTuneFill400 } from "../../assets/logos";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";

const HomePage: FunctionComponent = (): ReactElement => {
	const [movieList, setMovieList] = useState<GetMovieResponse>([]);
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
				popularity: 8361.829,
				overview:
					"With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
				originalLanguage: "en",
				averageRating: 5,
				personalRating: 5,
			},
			{
				id: 603693,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				popularity: 8361.829,
				overview:
					"With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
				originalLanguage: "en",
				averageRating: 5,
				personalRating: 5,
			},
			{
				id: 603694,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				popularity: 8361.829,
				overview:
					"With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
				originalLanguage: "en",
				averageRating: 5,
				personalRating: 5,
			},
			{
				id: 603695,
				posterUrl:
					"https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
				originalTitle: "John Wick: Chapter 4",
				title: "John Wick: Chapter 4",
				adult: false,
				genreIds: [28, 53, 80],
				popularity: 8361.829,
				overview:
					"With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
				originalLanguage: "en",
				averageRating: 5,
				personalRating: 5,
			},
		]);
	}, []);

	return (
		<div className="home-page__div">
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
			<div className="movie-items-container__div">
				{movieList.map(
					(movieElement: GetMovieResponseItem): ReactElement => {
						const setMovieElement = (
							newMovieElement: GetMovieResponseItem
						): void => {
							setMovieList(
								movieList.map(
									(
										movieListMapItem: GetMovieResponseItem
									): GetMovieResponseItem => {
										if (
											movieListMapItem.id ===
											movieElement.id
										) {
											return newMovieElement;
										} else {
											return movieListMapItem;
										}
									}
								)
							);
						};

						return (
							<MovieItem
								movieElement={movieElement}
								setMovieElement={setMovieElement}
								inputtedKey={movieElement.id}
								key={movieElement.id}
							/>
						);
					}
				)}
			</div>
			<PaginationBar numOfPages={10}></PaginationBar>
		</div>
	);
};

export { HomePage };
