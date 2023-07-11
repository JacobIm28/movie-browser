import React, { FunctionComponent, ReactElement } from "react";
import { TrendingMovieItemProps } from "./TrendingMovieItemProps";
import { genreToStringMap } from "../../functions/genre_to_string_map";
import { languageCodeToNameMap } from "../../functions/language_code_to_name_map";
import { StarSolidYellow } from "../../assets/logos";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { useAppSelector } from "../../store/hooks";
import { RootState } from "../../store";
import "./TrendingMovieItem.scss";

export const TrendingMovieItem: FunctionComponent<TrendingMovieItemProps> = (
	props: TrendingMovieItemProps
): ReactElement => {
	const { movieElement, inputtedKey } = props;
	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);

	return (
		<div
			className="trending-movie-item__div"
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

			<p className="descriptor__p">Popularity Score:</p>
			<p className="movie-popularity__p">
				{movieElement.popularityScore}
			</p>

			<p className="descriptor__p">Average Rating:</p>
			<div className="row-container__div">
				<p className="movie-rating__p">{movieElement.averageRating}</p>
				<img
					className="icon__img"
					src={StarSolidYellow}></img>
			</div>
			<p className="descriptor__p">Popularity:</p>
			<p className="movie-popularity__p">{movieElement.popularity}</p>
			<p className="descriptor__p">Overview:</p>
			<p className="movie-overview__p">{movieElement.overview}</p>
			<button
				className="movie__button"
				disabled={userState.accessToken === undefined}>
				{movieElement.favourite
					? "Remove from favourites"
					: "Add to favourites"}
			</button>
		</div>
	);
};
