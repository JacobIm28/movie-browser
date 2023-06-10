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
import "./HomePage.scss";
import { MovieItem } from "./movie_item/MovieItem";

const HomePage: FunctionComponent = (): ReactElement => {
	const [movieList, setMovieList] = useState<GetMovieResponse>([]);
	const [filters, setFilters] = useState<FiltersModel>({
		sortBy: SortType.Title,
		searchText: "",
		adultContent: false,
		minimumPopularity: 0,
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
				watched: false,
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
				watched: false,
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
				watched: true,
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
				watched: false,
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
						return (
							<MovieItem
								movieElement={movieElement}
								setMovieElement={(
									newMovieElement: GetMovieResponseItem
								) => {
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
								}}
								key={movieElement.id}></MovieItem>
						);
					}
				)}
			</div>
			<PaginationBar numOfPages={10}></PaginationBar>
		</div>
	);
};

export { HomePage };
