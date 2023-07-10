import React, { ChangeEvent, useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import { genreToStringMap } from "../../functions/genre_to_string_map";
import { MultiSelect } from "react-multi-select-component";
import { FiltersSectionProps } from "./FiltersSectionProps";
import { GenreTuple } from "../../types/GenreTuple";
import { genreListToGenreTupleList } from "../../functions/genre_to_genre_tuple";
import { genreTupleListToGenre } from "../../functions/genre_tuple_to_genre";
import { SortType } from "cs-348-project-shared";
import { LanguageTuple } from "../../types/LanguageTuple";
import { languageCodeToNameMap } from "../../functions/language_code_to_name_map";
import { languageCodeListToLanguageTupleList } from "../../functions/language_code_to_language_tuple";
import {
  languageTupleListToLanguageCodeList,
	languageTupleToLanguageCode,
} from "../../functions/language_code_tuple_to_language";
import { FilterNumberParameter } from "./filter_number_parameter/FilterNumberParameter";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";
import "./FiltersSection.scss";
import { DarkModeTuneFill400, LightModeTuneFill400 } from "../../assets/logos";

const FiltersSection: FunctionComponent<FiltersSectionProps> = (
	props: FiltersSectionProps
): ReactElement => {
	const languageOptions: LanguageTuple[] = [];
	languageCodeToNameMap.forEach((value: string, key: string): void => {
		languageOptions.push({ value: key, label: value });
	});
	const genreOptions: GenreTuple[] = [];
	genreToStringMap.forEach((value: string, key: number): void => {
		genreOptions.push({ value: key, label: value });
	});

	const [showFiltersSection, setShowFiltersSection] =
		useState<boolean>(false);

	const [useAdvancedTextSearch, setUseAdvancedTextSearch] =
		useState<boolean>(false);

	const settingsState: SettingsSliceState = useAppSelector(
		(storeState: RootState) => {
			return storeState.settings;
		}
	);

	return (
		<div className="filters-section__div">
			<div className="search-row__div">
				<input
					className="search-textbox__input"
					type="text"
					value={
						useAdvancedTextSearch
							? `Title: ${props.filters.searchByTitleText} Original Title: ${props.filters.searchByOriginalTitleText} Overview: ${props.filters.searchByOverview}`
							: props.filters.searchText
					}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						props.setFilters({
							...props.filters,
							searchText: e.target.value,
						})
					}
					placeholder="Search Text"
					disabled={useAdvancedTextSearch}
				/>
				<button
					className="show-filters__button"
					onClick={(): void => {
						setShowFiltersSection(!showFiltersSection);
					}}>
					{settingsState.darkmode ? (
						<img
							className="button-icon__img"
							src={DarkModeTuneFill400}></img>
					) : (
						<img
							className="button-icon__img"
							src={LightModeTuneFill400}></img>
					)}
				</button>
			</div>
			{showFiltersSection && (
				<div className="content__div">
					<p className="title__p">Filters:</p>
					<div className="outer-container__div">
						<p className="descriptor__p">Sort By:</p>
						<div className="row-container__div">
							{[
								SortType.Title,
								SortType.Popularity,
								SortType.Rating,
							].map((sortTypeItem: SortType): ReactElement => {
								return (
									<button
										key={sortTypeItem}
										className={
											props.filters.sortBy ===
											sortTypeItem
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
							onChange={(
								e: ChangeEvent<HTMLInputElement>
							): void =>
								props.setFilters({
									...props.filters,
									searchText: e.target.value,
								})
							}
							placeholder="Search Text"
							disabled={useAdvancedTextSearch}
						/>
					</div>

					<button
						className="toggle__button"
						onClick={(): void => {
							if (!useAdvancedTextSearch) {
								props.setFilters({
									...props.filters,
									searchText: "",
									searchByTitleText: undefined,
									searchByOriginalTitleText: undefined,
									searchByOverview: undefined,
								});
							} else {
								props.setFilters({
									...props.filters,
									searchText: undefined,
									searchByTitleText: "",
									searchByOriginalTitleText: "",
									searchByOverview: "",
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
								placeholder="Search by Title"
								onChange={(
									e: ChangeEvent<HTMLInputElement>
								): void =>
									props.setFilters({
										...props.filters,
										searchByTitleText: e.target.value,
									})
								}
							/>
							<p className="descriptor__p">
								Search by original title:
							</p>
							<input
								className="textbox__input"
								type="text"
								value={props.filters.searchByOriginalTitleText}
								placeholder="Search by Original Title"
								onChange={(
									e: ChangeEvent<HTMLInputElement>
								): void =>
									props.setFilters({
										...props.filters,
										searchByOriginalTitleText:
											e.target.value,
									})
								}
							/>
							<p className="descriptor__p">Search by overview:</p>
							<input
								className="textbox__input"
								type="text"
								value={props.filters.searchByOverview}
								placeholder="Search by Overview"
								onChange={(
									e: ChangeEvent<HTMLInputElement>
								): void =>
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
							onChange={(
								languageTupleList: LanguageTuple[]
							): void => {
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
					<FilterNumberParameter
						numberParameterLabel="Minimum Rating"
						numberParameter={props.filters.minimumRating}
						setNumberParameter={(
							newNumberParameter?: number
						): void => {
							props.setFilters({
								...props.filters,
								minimumRating: newNumberParameter,
							});
						}}
					/>
					<FilterNumberParameter
						numberParameterLabel="Minimum Vote Count"
						numberParameter={props.filters.minimumVoteCount}
						setNumberParameter={(
							newNumberParameter?: number
						): void => {
							props.setFilters({
								...props.filters,
								minimumVoteCount: newNumberParameter,
							});
						}}
					/>
					<FilterNumberParameter
						numberParameterLabel="Minimum Popularity"
						numberParameter={props.filters.minimumPopularity}
						setNumberParameter={(
							newNumberParameter?: number
						): void => {
							props.setFilters({
								...props.filters,
								minimumPopularity: newNumberParameter,
							});
						}}
					/>
					<div className="outer-container__div">
						<p className="descriptor__p">Genres</p>
						<MultiSelect
							className="multiselect"
							options={genreOptions}
							value={genreListToGenreTupleList(
								props.filters.genres
							)}
							onChange={(genreTupleList: GenreTuple[]): void => {
								props.setFilters({
									...props.filters,
									genres: genreTupleListToGenre(
										genreTupleList
									),
								});
							}}
							labelledBy="Genres"
						/>
					</div>
				</div>
			)}
		</div>
	);
};

export { FiltersSection };
