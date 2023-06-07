import React, {
	FunctionComponent,
	ReactElement,
	useEffect,
	useState,
} from "react";
import { FiltersModel, GetMovieResponse } from "cs-348-project-shared";
import { GetMovieResponseItem } from "cs-348-project-shared";
import { genreToStringMap } from "../../functions/genre_to_string_map";
import { PaginationBar } from "./pagination_bar/PaginationBar";
import { FiltersSection } from "./filters_section/FiltersSection";
import "./HomePage.scss";

const HomePage: FunctionComponent = (): ReactElement => {
	const [movieList, setMovieList] = useState<GetMovieResponse>([]);
	const [filters, setFilters] = useState<FiltersModel>({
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
							<div
								className="movie-item-container__div"
								key={movieElement.id}>
								<p className="descriptor__p">Title:</p>
								<p className="movie-title__p">
									{movieElement.title}
								</p>

								<p className="descriptor__p">Original Title:</p>
								<p className="movie-original-title__p">
									{movieElement.originalTitle}
								</p>
								<img
									className="movie-poster__img"
									src={movieElement.posterUrl}
									alt="movie poster"
								/>
								<p className="descriptor__p">Genres:</p>
								<div className="genres-container__div">
									{movieElement.genreIds.map(
										(
											genreIdElement: number
										): ReactElement => {
											return (
												<div
													className="genre-id-element__div"
													key={genreIdElement}>
													{genreToStringMap.get(
														genreIdElement
													)}
												</div>
											);
										}
									)}
								</div>

								<p className="descriptor__p">Popularity:</p>
								<p>{movieElement.popularity}</p>
								<p className="descriptor__p">Overview:</p>
								<p className="movie-overview__p">
									{movieElement.overview}
								</p>
							</div>
						);
					}
				)}
			</div>
			<PaginationBar numOfPages={10}></PaginationBar>
		</div>
	);
};

export { HomePage };
