import React, {
	FunctionComponent,
	ReactElement,
	createRef,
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
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { RootState } from "../../store";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { useAppSelector } from "../../store/hooks";
import { axiosInstance } from "../../services/AxiosService";
import { AxiosError, AxiosResponse } from "axios";
import "./HomePage.scss";

const HomePage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);

	const [movieList, setMovieList] = useState<GetMovieResponse>([]);
	const [filters, setFilters] = useState<FiltersModel>({
		sortBy: SortType.Popularity,
		searchText: "",
		originalLanguages: [],
		adultContent: false,
		minimumRating: undefined,
		minimumVoteCount: undefined,
		minimumPopularity: undefined,
		genres: [],
	});

	const [useAdvancedTextSearch, setUseAdvancedTextSearch] =
		useState<boolean>(false);

	const settingsState: SettingsSliceState = useAppSelector(
		(storeState: RootState) => {
			return storeState.settings;
		}
	);
	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);

	const [loading, setLoading] = useState<boolean>(false);

	const movieItemsContainerDivRef = createRef<HTMLDivElement>();

	useEffect((): void => {
		setLoading(true);
		if (userState.uid) {
			getMovies()
				.then((response): void => {
					const responseData: GetMovieResponse =
						response.data as GetMovieResponse;
					if (responseData) {
						setMovieList(responseData);
					}
				})
				.catch((error) => {
					throw error;
				})
				.finally(() => {
					setLoading(false);
				});
		}
	}, [currentPage, userState]);

	const getMovies = async () => {
		setLoading(true);
		const options = {
			method: "GET",
			url: `movies?uid=${
				userState.uid
			}&pageNumber=${currentPage}&pageSize=50&filters=${JSON.stringify(
				filters
			)}`,
			headers: {
				accept: "application/json",
			},
		};
		const response = await axiosInstance(options);
		return response;
	};

	const handleSearch = (): void => {
		getMovies()
			.then((response: AxiosResponse<GetMovieResponse>): void => {
				const movies: GetMovieResponse =
					response.data as GetMovieResponse;
				if (movies !== undefined) {
					setMovieList(movies);
				}
			})
			.catch((error: AxiosError): void => {
				console.log(error.message);
			});
	};

	return (
		<div className="home-page__div">
			<FiltersSection
				filters={filters}
				setFilters={setFilters}
				useAdvancedTextSearch={useAdvancedTextSearch}
				setUseAdvancedTextSearch={setUseAdvancedTextSearch}
			/>
			<button
				className="search-with-filters__button"
				onClick={handleSearch}>
				Apply Filters
			</button>
			<div
				className="movie-items-container__div"
				ref={movieItemsContainerDivRef}>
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
				onIndexChange={(newIndex: number): void => {
					setCurrentPage(newIndex);
					movieItemsContainerDivRef.current?.scrollIntoView({
						behavior: "smooth",
						block: "start",
					});
				}}
			/>
		</div>
	);
};

export { HomePage };
