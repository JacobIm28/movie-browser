import React, { ChangeEvent, RefObject, createRef, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import { genreToStringMap } from "../../../functions/genre_to_string_map";
import { MultiSelect } from "react-multi-select-component";
import { FiltersSectionProps } from "./FiltersSectionProps";
import { GenreTuple } from "../../../types/GenreTuple";
import { genreListToGenreTupleList } from "../../../functions/genre_to_genre_tuple";
import { genreTupleListToGenre } from "../../../functions/genre_tuple_to_genre";
import { SortType } from "cs-348-project-shared";
import { LanguageTuple } from "../../../types/LanguageTuple";
import { languageCodeToNameMap } from "../../../functions/language_code_to_name_map";
import { languageCodeListToLanguageTupleList } from "../../../functions/language_code_to_language_tuple";
import { languageTupleListToLanguageCodeList } from "../../../functions/language_code_tuple_to_language";
import "./FiltersSection.scss";

const FiltersSection: FunctionComponent<FiltersSectionProps> = (
	props: FiltersSectionProps
): ReactElement => {
	const languageOptions: LanguageTuple[] = [];
	languageCodeToNameMap.forEach((value: string, key: string) => {
		languageOptions.push({ value: key, label: value });
	});
	const genreOptions: GenreTuple[] = [];
	genreToStringMap.forEach((value: string, key: number) => {
		genreOptions.push({ value: key, label: value });
	});

	const [useAdvancedTextSearch, setUseAdvancedTextSearch] =
		useState<boolean>(false);

	const minimumRatingNumberInputRef: RefObject<HTMLInputElement> =
		createRef();
	const minimumVoteCountNumberInputRef: RefObject<HTMLInputElement> =
		createRef();
	const minimumPopularityNumberInputRef: RefObject<HTMLInputElement> =
		createRef();

	return (
		<div className="filters-section__div">
			<p className="title__p">Filters:</p>
			<div className="outer-container__div">
				<p className="descriptor__p">Sort By:</p>
				<div className="row-container__div">
					{[SortType.Title, SortType.Popularity, SortType.Rating].map(
						(sortTypeItem: SortType): ReactElement => {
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
						}
					)}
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
					disabled={useAdvancedTextSearch}
				/>
			</div>

			<button
				className="toggle__button"
				onClick={(): void => {
					if (!useAdvancedTextSearch) {
						props.setFilters({
							...props.filters,
							searchByTitleText: undefined,
							searchByOriginalTitleText: undefined,
							searchByOverview: undefined,
						});
					} else {
						props.setFilters({
							...props.filters,
							searchText: undefined,
						});
					}
					setUseAdvancedTextSearch(!useAdvancedTextSearch);
				}}>
				{useAdvancedTextSearch
					? "Don't Use Advanced Text Search"
					: "Use Advanced Text Search"}
			</button>

			{useAdvancedTextSearch && (
				<div className="subsection-container__div">
					<p className="descriptor__p">Search by title:</p>
					<input
						className="textbox__input"
						type="text"
						value={props.filters.searchByTitleText}
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							props.setFilters({
								...props.filters,
								searchByTitleText: e.target.value,
							})
						}
					/>
					<p className="descriptor__p">Search by original title:</p>
					<input
						className="textbox__input"
						type="text"
						value={props.filters.searchByOriginalTitleText}
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							props.setFilters({
								...props.filters,
								searchByOriginalTitleText: e.target.value,
							})
						}
					/>
					<p className="descriptor__p">Search by overview:</p>
					<input
						className="textbox__input"
						type="text"
						value={props.filters.searchByOverview}
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							props.setFilters({
								...props.filters,
								searchByOverview: e.target.value,
							})
						}
					/>
				</div>
			)}

			<div className="outer-container__div">
				<p className="descriptor__p">Original Languages:</p>
				<MultiSelect
					className="multiselect"
					options={languageOptions}
					value={languageCodeListToLanguageTupleList(
						props.filters.originalLanguages
					)}
					onChange={(languageTupleList: LanguageTuple[]): void => {
						props.setFilters({
							...props.filters,
							originalLanguages:
								languageTupleListToLanguageCodeList(
									languageTupleList
								),
						});
					}}
					labelledBy="Original Languages"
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
				<p className="descriptor__p">Minimum Rating:</p>
				<input
					className="textbox__input"
					type="number"
					value={props.filters.minimumRating}
					disabled={props.filters.minimumRating === undefined}
					ref={minimumRatingNumberInputRef}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						props.setFilters({
							...props.filters,
							minimumRating: e.target.valueAsNumber,
						})
					}
				/>
				<button
					className="enable-disable-param__button"
					onClick={(): void => {
						props.setFilters({
							...props.filters,
							minimumRating:
								props.filters.minimumRating === undefined
									? minimumRatingNumberInputRef.current
											?.valueAsNumber
									: undefined,
						});
					}}>
					{props.filters.minimumRating === undefined
						? "Filter with this parameter."
						: "Do not filter with this parameter."}
				</button>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Minimum Vote Count:</p>
				<input
					className="textbox__input"
					type="number"
					value={props.filters.minimumVoteCount}
					disabled={props.filters.minimumVoteCount === undefined}
					ref={minimumVoteCountNumberInputRef}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						props.setFilters({
							...props.filters,
							minimumVoteCount: e.target.valueAsNumber,
						})
					}
				/>
				<button
					className="enable-disable-param__button"
					onClick={(): void => {
						props.setFilters({
							...props.filters,
							minimumVoteCount:
								props.filters.minimumVoteCount === undefined
									? minimumVoteCountNumberInputRef.current
											?.valueAsNumber
									: undefined,
						});
					}}>
					{props.filters.minimumVoteCount === undefined
						? "Filter with this parameter."
						: "Do not filter with this parameter."}
				</button>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Minimum Popularity:</p>
				<input
					className="textbox__input"
					type="number"
					value={props.filters.minimumPopularity}
					disabled={props.filters.minimumPopularity === undefined}
					ref={minimumPopularityNumberInputRef}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						props.setFilters({
							...props.filters,
							minimumPopularity: e.target.valueAsNumber,
						})
					}
				/>
				<button
					className="enable-disable-param__button"
					onClick={(): void => {
						props.setFilters({
							...props.filters,
							minimumPopularity:
								props.filters.minimumPopularity === undefined
									? minimumPopularityNumberInputRef.current
											?.valueAsNumber
									: undefined,
						});
					}}>
					{props.filters.minimumPopularity === undefined
						? "Filter with this parameter."
						: "Do not filter with this parameter."}
				</button>
			</div>
			<div className="outer-container__div">
				<p className="descriptor__p">Genres</p>
				<MultiSelect
					className="multiselect"
					options={genreOptions}
					value={genreListToGenreTupleList(props.filters.genres)}
					onChange={(genreTupleList: GenreTuple[]): void => {
						props.setFilters({
							...props.filters,
							genres: genreTupleListToGenre(genreTupleList),
						});
					}}
					labelledBy="Genres"
				/>
			</div>
		</div>
	);
};

export { FiltersSection };
