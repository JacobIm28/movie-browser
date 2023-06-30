import React, {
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
			<button
				className="show-filters__button"
				onClick={(): void => {
					setShowFiltersSection(!showFiltersSection);
				}}>
				{showFiltersSection ? "Hide" : "Show"} Filters
			</button>
			{showFiltersSection && (
				<FiltersSection
					filters={filters}
					setFilters={setFilters}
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
