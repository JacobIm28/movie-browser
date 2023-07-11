import React, { useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	GetTrendingMovieResponse,
	TrendingMovieModel,
} from "cs-348-project-shared";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import "./TrendingPage.scss";
import { TrendingMovieItem } from "../../components/trending_movie_item/TrendingMovieItem";
import { axiosInstance } from "../../services/AxiosService";
import { AxiosError, AxiosResponse } from "axios";

const TrendingPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetTrendingMovieResponse>([]);

	useEffect((): void => {
		if (movieList && movieList.length > 0) return;
		axiosInstance({
			method: "GET",
			url: `/movies/trending`,
		}).then((response: AxiosResponse<GetTrendingMovieResponse>): void => {
					setMovieList(response.data);
				}
			)
			.catch((error: AxiosError<GetTrendingMovieResponse>): void => {
				throw error;
			});
	}, [currentPage]);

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
