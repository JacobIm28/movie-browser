import React, { ChangeEvent } from "react";
import { FunctionComponent, ReactElement } from "react";
import { genreToStringMap } from "../../../functions/genre_to_string_map";
import { MultiSelect } from "react-multi-select-component";
import { FiltersSectionProps } from "./FiltersSectionProps";
import { GenreTuple } from "../../../types/GenreTuple";
import { genreListToStringTuple } from "../../../functions/genre_to_string_tuple";
import { genreTupleListToGenre } from "../../../functions/genre_tuple_to_genre";
import "./FiltersSection.scss";
import { SortType } from "cs-348-project-shared";

const FiltersSection: FunctionComponent<FiltersSectionProps> = (
	props: FiltersSectionProps
): ReactElement => {
	const genreOptions: GenreTuple[] = [];
	genreToStringMap.forEach((value: string, key: number) => {
		genreOptions.push({ value: key, label: value });
	});

	return (
		<div className="filters-section__div">
			<p className="title__p">Filters:</p>
			<div className="outer-container__div">
				<p className="descriptor__p">Sort By:</p>
				<div className="row-container__div">
					{[
						SortType.Title,
						SortType.Popularity,
						SortType.NumberWatched,
					].map((sortTypeItem: SortType) => {
						return (
							<button
								key={sortTypeItem}
								className={
									props.filters.sortBy === sortTypeItem
										? "selection-selected__button"
										: "selection-unselected__button"
								}
								onClick={(): void => {
									props.setFilters({
										...props.filters,
										sortBy: sortTypeItem,
									});
								}}>
								{sortTypeItem}
							</button>
						);
					})}
				</div>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Search:</p>
				<input
					className="textbox__input"
					type="text"
					value={props.filters.searchText}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						props.setFilters({
							...props.filters,
							searchText: e.target.value,
						})
					}
				/>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Adult Content:</p>
				<div className="row-container__div">
					<button
						className={
							props.filters.adultContent
								? "selection-unselected__button"
								: "selection-selected__button"
						}
						onClick={(): void => {
							props.setFilters({
								...props.filters,
								adultContent: false,
							});
						}}>
						Hide Adult Content
					</button>
					<button
						className={
							props.filters.adultContent
								? "selection-selected__button"
								: "selection-unselected__button"
						}
						onClick={(): void => {
							props.setFilters({
								...props.filters,
								adultContent: true,
							});
						}}>
						Show Adult Content
					</button>
				</div>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Minimum Popularity:</p>
				<input
					className="textbox__input"
					type="number"
					value={props.filters.minimumPopularity}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						props.setFilters({
							...props.filters,
							minimumPopularity: e.target.valueAsNumber,
						})
					}
				/>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Genres</p>
				<MultiSelect
					options={genreOptions}
					value={genreListToStringTuple(props.filters.genres)}
					onChange={(genreTupleList: GenreTuple[]): void => {
						props.setFilters({
							...props.filters,
							genres: genreTupleListToGenre(genreTupleList),
						});
					}}
					labelledBy="Test"
				/>
			</div>
		</div>
	);
};

export { FiltersSection };
