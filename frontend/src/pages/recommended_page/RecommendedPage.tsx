import React, { useEffect, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import "./RecommendedPage.scss";
import { GetMovieResponse, MovieModel } from "cs-348-project-shared";
import { MovieItem } from "../../components/movie_item/MovieItem";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";
import { axiosInstance } from "../../services/AxiosService";

const RecommendedPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetMovieResponse>([]);

	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);

	useEffect((): void => {
		if(!userState.uid) return;
		axiosInstance({
			method: "GET",
			url: `/movies/recommended?userId=${userState.uid}`,
			//Will uncomment the bottom when userState.accessToken is not undefined/fixed
			// headers: {
			// 	Authorization: `Bearer ${userState.accessToken}`,
			// },
		}).then((response: any): void => {
			setMovieList(response.data);
		});
	}, [currentPage]);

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
