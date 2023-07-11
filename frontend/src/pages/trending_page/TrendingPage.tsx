import React, { useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	GetTrendingMovieResponse,
	TrendingMovieModel,
} from "cs-348-project-shared";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import "./TrendingPage.scss";
import { TrendingMovieItem } from "../../components/trending_movie_item/TrendingMovieItem";

const TrendingPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetTrendingMovieResponse>([]);

	useEffect((): void => {
		setMovieList([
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
				favourite: false,
				popularityScore: 10,
			},
			{
				id: 603696,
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
				favourite: false,
				popularityScore: 10,
			},
			{
				id: 603697,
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
				favourite: false,
				popularityScore: 10,
			},
			{
				id: 603698,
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
				favourite: false,
				popularityScore: 10,
			},
		]);
	}, []);

	return (
		<div className="trending-page__div">
			<p className="title__p">Trending</p>

			<div className="movie-items-container__div">
				{movieList.map(
					(movieElement: TrendingMovieModel): ReactElement => {
						const setMovieElement = (
							newMovieElement: TrendingMovieModel
						): void => {
							setMovieList(
								movieList.map(
									(
										movieListMapItem: TrendingMovieModel
									): TrendingMovieModel => {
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
							<TrendingMovieItem
								movieElement={movieElement}
								setMovieElement={setMovieElement}
								inputtedKey={movieElement.id}
								key={movieElement.id}
							/>
						);
					}
				)}
				p
			</div>
			<PaginationBar
				numOfPages={10}
				onIndexChange={setCurrentPage}
			/>
		</div>
	);
};

export { TrendingPage };
