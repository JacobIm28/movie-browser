import React, { FunctionComponent, ReactElement } from "react";
import { MovieItemProps } from "./MovieItemProps";
import { genreToStringMap } from "../../../functions/genre_to_string_map";
import "./MovieItem.scss";

export const MovieItem: FunctionComponent<MovieItemProps> = (
	props: MovieItemProps
): ReactElement => {
	const { movieElement, setMovieElement, key } = props;

	return (
		<div
			className="movie-item__div"
			key={key}>
			<p className="descriptor__p">Title:</p>
			<p className="movie-title__p">{movieElement.title}</p>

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

			<p className="descriptor__p">Popularity:</p>
			<p>{movieElement.popularity}</p>
			<p className="descriptor__p">Overview:</p>
			<p className="movie-overview__p">{movieElement.overview}</p>

			<button
				className="movie__button"
				onClick={(): void => {
					setMovieElement({
						...movieElement,
						watched: !movieElement.watched,
					});
				}}>
				{movieElement.watched
					? "I haven't watched this movie yet"
					: "I've already watched this movie"}
			</button>
		</div>
	);
};
