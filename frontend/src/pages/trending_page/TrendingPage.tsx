import React, { useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	GetMovieResponse,
	GetTrendingMovieResponse,
	MovieModel,
	TrendingMovieModel,
} from "cs-348-project-shared";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import "./TrendingPage.scss";
import { TrendingMovieItem } from "../../components/trending_movie_item/TrendingMovieItem";
import { axiosInstance } from "../../services/AxiosService";
import { AxiosError, AxiosResponse } from "axios";
import { MovieItem } from "../../components/movie_item/MovieItem";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";

const TrendingPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetMovieResponse>([]);

	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);

	useEffect((): void => {
		if (movieList && movieList.length > 0) return;
		axiosInstance({
			method: "GET",
			url: `/movies/trending`,
			params: {
				uid: userState.uid,
			},
		})
			.then((response: AxiosResponse<GetMovieResponse>): void => {
				setMovieList(response.data);
			})
			.catch((error: AxiosError<GetMovieResponse>): void => {
				console.log(error);
			});
	}, [movieList]);

	return (
		<div className="trending-page__div">
			<p className="title__p">Trending</p>

			<div className="movie-items-container__div">
				{movieList.map((movieElement: MovieModel): ReactElement => {
					const setMovieElement = (
						newMovieElement: MovieModel
					): void => {
						setMovieList(
							movieList.map(
								(movieListMapItem: MovieModel): MovieModel => {
									if (
										movieListMapItem.id === movieElement.id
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
							popularityScore={movieElement.popularityScore}
						/>
					);
				})}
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
