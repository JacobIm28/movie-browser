import React, {
	ChangeEvent,
	FunctionComponent,
	MouseEventHandler,
	ReactElement,
} from "react";
import { MovieItemProps } from "./MovieItemProps";
import { genreToStringMap } from "../../functions/genre_to_string_map";
import { languageCodeToNameMap } from "../../functions/language_code_to_name_map";
import { StarSolidYellow } from "../../assets/logos";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { useAppSelector } from "../../store/hooks";
import { RootState } from "../../store";
import "./MovieItem.scss";
import { axiosInstance } from "../../services/AxiosService";

export const MovieItem: FunctionComponent<MovieItemProps> = (
	props: MovieItemProps
): ReactElement => {
	const { movieElement, setMovieElement, inputtedKey } = props;
	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);
	const validRating = (candidateRating: string): boolean => {
		if (candidateRating === "") {
			return true;
		}

		const candidateRatingAsNumber: number = parseInt(candidateRating);
		if (
			/^\d+$/.test(candidateRating) &&
			candidateRatingAsNumber >= 0 &&
			candidateRatingAsNumber <= 10
		) {
			return true;
		}
		return false;
	};

	const handleToggleFavourite = (): void => {
		toggleFavourite(movieElement.id, movieElement.favourite)
			.then((res) => {
				if (res) {
					setMovieElement({
						...movieElement,
						favourite: !movieElement.favourite,
					});
				}
			})
			.catch((error) => {
				throw error;
			});
	};

	const toggleFavourite = async (id: number, isFavourite: boolean) => {
		try {
			const options = {
				method: isFavourite ? "DELETE" : "POST",
				url: `/favourites/${isFavourite ? "delete" : "new"}`,
				data: {
					id,
				},
				headers: {
					accept: "application/json",
					Authorization: `Bearer ${userState.accessToken}`,
				},
			};
			const response = await axiosInstance(options);
			return response.data;
		} catch (error) {
			console.log(error);
			throw error;
		}
	};

	const handleUpdateRating = (): void => {
		if (movieElement.personalRating) {
			updateRating(movieElement.id, movieElement.personalRating).catch(
				(error) => {
					throw error;
				}
			);
		}
	};

	const updateRating = async (id: number, rating: number) => {
		try {
			const options = {
				method: "POST",
				url: `/reviews/update`,
				data: {
					id,
					rating,
				},
				headers: {
					accept: "application/json",
					Authorization: `Bearer ${userState.accessToken}`,
				},
			};
			const response = await axiosInstance(options);
			return response.data;
		} catch (error) {
			console.log(error);
		}
	};

	const handleDeleteRating = (): void => {
		deleteRating(movieElement.id)
			.then((res) => {
				if (res) {
					setMovieElement({
						...movieElement,
						personalRating: null,
					});
				}
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const deleteRating = async (id: number) => {
		try {
			const options = {
				method: "DELETE",
				url: `/reviews/delete?id=${id}`,
				headers: {
					accept: "application/json",
					Authorization: `Bearer ${userState.accessToken}`,
				},
			};
			const response = await axiosInstance(options);
			return response.data;
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div
			className="movie-item__div"
			key={inputtedKey}>
			<p className="descriptor__p">Title:</p>
			<p className="movie-title__p">{movieElement.title}</p>

			<p className="descriptor__p">Original Title:</p>
			<p className="movie-original-title__p">
				{movieElement.originalTitle}
			</p>
			<p className="descriptor__p">Original Language:</p>
			<p className="movie-original-language__p">
				{languageCodeToNameMap.get(movieElement.originalLanguage)}
			</p>
			<img
				className="movie-poster__img"
				src={movieElement.posterUrl}
				alt={`${movieElement.title} poster`}
			/>
			<p className="descriptor__p">Genres:</p>
			<div className="genres-container__div">
				{movieElement.genreIds.map(
					(genreIdElement: number): ReactElement => {
						if (genreToStringMap.has(genreIdElement)) {
							return (
								<div
									className="genre-id-element__div"
									key={genreIdElement}>
									{genreToStringMap.get(genreIdElement)}
								</div>
							);
						} else {
							return <></>;
						}
					}
				)}
			</div>
			{movieElement?.popularityScore && (
				<>
					<p className="descriptor__p">Trending Score:</p>
					<p className="movie-popularity__p">
						{movieElement.popularityScore}
					</p>
				</>
			)}
			<p className="descriptor__p">Average Rating:</p>
			<div className="row-container__div">
				<p className="movie-rating__p">{movieElement.averageRating}</p>
				<img
					className="icon__img"
					src={StarSolidYellow}></img>
			</div>

			{movieElement?.personalRating && (
				<>
					<p className="descriptor__p">Personal Rating:</p>
					<div className="row-container__div">
						<input
							className="movie-rating__input"
							type="number"
							disabled={userState.accessToken === undefined}
							value={
								movieElement.personalRating === null ||
								movieElement.personalRating < 0 ||
								movieElement.personalRating > 10
									? ""
									: movieElement.personalRating
							}
							onChange={(
								e: ChangeEvent<HTMLInputElement>
							): void => {
								if (validRating(e.target.value)) {
									setMovieElement({
										...movieElement,
										personalRating: Number.isNaN(
											e.target.valueAsNumber
										)
											? 0
											: e.target.valueAsNumber,
									});
								}
							}}
						/>
						<img
							className="icon__img"
							src={StarSolidYellow}></img>
					</div>
					<div className="row-container__div">
						<button
							className="movie__button"
							disabled={userState.accessToken === undefined}
							onClick={handleDeleteRating}>
							Remove Rating
						</button>
						<button
							className="movie__button"
							disabled={userState.accessToken === undefined}
							onClick={handleUpdateRating}>
							Update Rating
						</button>
					</div>
				</>
			)}
			<p className="descriptor__p">Popularity:</p>
			<p className="movie-popularity__p">{movieElement.popularity}</p>
			<p className="descriptor__p">Overview:</p>
			<p className="movie-overview__p">{movieElement.overview}</p>
			<button
				className="movie__button"
				disabled={userState.accessToken === undefined}
				onClick={handleToggleFavourite}>
				{movieElement.favourite
					? "Remove from favourites"
					: "Add to favourites"}
			</button>
		</div>
	);
};
