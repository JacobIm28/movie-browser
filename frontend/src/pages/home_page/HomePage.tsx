import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	useEffect,
	useState,
} from "react";
import {
	FiltersModel,
	GetMovieResponse,
	SortType,
} from "cs-348-project-shared";
import { MovieModel } from "cs-348-project-shared";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import { FiltersSection } from "../../components/filters_section/FiltersSection";
import { MovieItem } from "../../components/movie_item/MovieItem";
import { DarkModeTuneFill400, LightModeTuneFill400 } from "../../assets/logos";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";
import "./HomePage.scss";
import { axiosInstance } from "../../services/AxiosService";

const HomePage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);

	const [movieList, setMovieList] = useState<GetMovieResponse>([]);
	const [filters, setFilters] = useState<FiltersModel>({
		sortBy: SortType.Title,
		searchText: "",
		originalLanguages: [],
		adultContent: false,
		minimumRating: undefined,
		minimumVoteCount: undefined,
		minimumPopularity: undefined,
		genres: [],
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

	const [loading, setLoading] = useState<boolean>(false);

	useEffect(() => {
		// getDefaultMovies();
	}, [currentPage]);

	const handleSearch = async () => {
		try {
			setLoading(true);
			const response = await axiosInstance.get("/movies");
      console.log(response);
      const movies = response.data;
			setMovieList(movies);
			setLoading(false);
		} catch (error) {
			console.log(error);
		}
	};

	// const getDefaultMovies = async () => {
	//   setLoading(true);
	//   const response = await getDefaultMovies();
	//   console.log(response);
	//   // setMovieList(response);
	//   setLoading(false);
	// };

	return (
		<div className="home-page__div">
			<div className="search-row__div">
				<input
					className="search-textbox__input"
					type="text"
					value={
						useAdvancedTextSearch
							? `Title: ${filters.searchByTitleText} Original Title: ${filters.searchByOriginalTitleText} Overview: ${filters.searchByOverview}`
							: filters.searchText
					}
					onChange={(e: ChangeEvent<HTMLInputElement>): void =>
						setFilters({
							...filters,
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
				<FiltersSection
					filters={filters}
					setFilters={setFilters}
					useAdvancedTextSearch={useAdvancedTextSearch}
					setUseAdvancedTextSearch={setUseAdvancedTextSearch}
				/>
			)}
			<button
				className="search-with-filters__button"
				onClick={handleSearch}>
				Apply Filters
			</button>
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
			</div>
			<PaginationBar
				numOfPages={10}
				onIndexChange={setCurrentPage}
			/>
		</div>
	);
};

export { HomePage };
