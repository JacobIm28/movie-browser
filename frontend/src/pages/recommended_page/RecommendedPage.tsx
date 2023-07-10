import React, { useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	GetMovieResponse,
	GetRecommendedMovieResponse,
	MovieModel,
} from "cs-348-project-shared";
import { MovieItem } from "../../components/movie_item/MovieItem";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";
import { axiosInstance } from "../../services/AxiosService";
import "./RecommendedPage.scss";
import { AxiosError, AxiosResponse } from "axios";

const RecommendedPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetMovieResponse>([]);

	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);

	useEffect((): void => {
		if (!userState.uid) {
			if (window.localStorage.getItem(`recommended + ${userState.uid}`)) {
				window.localStorage.removeItem(
					`recommended + ${userState.uid}`
				);
			}
			return;
		}
		if (
			window.localStorage.getItem(`recommended + ${userState.uid}`) &&
			movieList.length === 0
		) {
			setMovieList(
				JSON.parse(
					window.localStorage.getItem(
						`recommended + ${userState.uid}`
					) || "[]"
				)
			);
			return;
		}
		axiosInstance({
			method: "GET",
			url: `/movies/recommended?userId=${userState.uid}`,
			headers: {
				Authorization: `Bearer ${userState.accessToken}`,
			},
		})
			.then(
				(
					response: AxiosResponse<GetRecommendedMovieResponse>
				): void => {
					window.localStorage.setItem(
						`recommended + ${userState.uid}`,
						JSON.stringify(response.data)
					);
				}
			)
			.catch((error: AxiosError<GetRecommendedMovieResponse>): void => {
				throw error;
			});
	}, [currentPage]);

	useEffect((): void => {
		if (movieList && movieList.length > 0) return;
		setMovieList(
			JSON.parse(
				window.localStorage.getItem(`recommended + ${userState.uid}`) ||
					"[]"
			)
		);
	});

	return (
		<div className="recommended-page__div">
			<p className="title__p">
				{`${
					userState.username === undefined
						? "Someone"
						: userState.username
				}'s Recommended Movies`}
			</p>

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

export { RecommendedPage };
