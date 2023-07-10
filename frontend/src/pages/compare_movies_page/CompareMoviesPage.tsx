import React, { useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	CompareMovieModel,
	CompareMovieOptionsModel,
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

	const [compareMovieOptions, setCompareMovieOptions] =
		useState<CompareMovieOptionsModel>({
			showMoviesWithNoRating: true,
		});

	const [useAdvancedTextSearch, setUseAdvancedTextSearch] =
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
				compareMovieOptions={compareMovieOptions}
				setCompareMovieOptions={setCompareMovieOptions}
			/>

			<FiltersSection
				filters={filters}
				setFilters={setFilters}
				useAdvancedTextSearch={useAdvancedTextSearch}
				setUseAdvancedTextSearch={setUseAdvancedTextSearch}
			/>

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
