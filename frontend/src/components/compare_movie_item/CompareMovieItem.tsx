import React, { FunctionComponent, ReactElement } from "react";
import { CompareMovieItemProps } from "./CompareMovieItemProps";
import { genreToStringMap } from "../../functions/genre_to_string_map";
import { languageCodeToNameMap } from "../../functions/language_code_to_name_map";
import { StarSolidYellow } from "../../assets/logos";
import { UserRatingPair } from "cs-348-project-shared";
import "./CompareMovieItem.scss";

export const CompareMovieItem: FunctionComponent<CompareMovieItemProps> = (
	props: CompareMovieItemProps
): ReactElement => {
	const { movieElement } = props;

	return (
		<div className="compare-movie-item__div">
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
				alt="movie poster"
			/>
			<p className="descriptor__p">Genres:</p>
			<div className="genres-container__div">
				{movieElement.genreIds.map(
					(genreIdElement: number): ReactElement => {
						return (
							<div
								className="genre-id-element__div"
								key={genreIdElement}>
								{genreToStringMap.get(genreIdElement)}
							</div>
						);
					}
				)}
			</div>

			<p className="descriptor__p">Average Rating:</p>
			<div className="row-container__div">
				<p className="movie-rating__p">{movieElement.averageRating}</p>
				<img
					className="icon__img"
					src={StarSolidYellow}></img>
			</div>

			{movieElement.userRatings.map(
				(userRatingPair: UserRatingPair): ReactElement => {
					return (
						<React.Fragment key={userRatingPair.username}>
							<p className="descriptor__p">{`${userRatingPair.username}'s rating:`}</p>
							<div className="row-container__div">
								<p className="movie-rating__p">
									{userRatingPair.rating === undefined
										? "N/A"
										: userRatingPair.rating}
								</p>
								<img
									className="icon__img"
									src={StarSolidYellow}></img>
							</div>
						</React.Fragment>
					);
				}
			)}
		</div>
	);
};
