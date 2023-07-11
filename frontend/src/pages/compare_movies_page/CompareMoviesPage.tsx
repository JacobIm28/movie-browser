import React, { useState } from "react";
import { FunctionComponent, ReactElement } from "react";
import {
	CompareMovieOptionsModel,
	FiltersModel,
	GetCompareMoviesResponse,
	SortType,
	CompareMovieModel,
} from "cs-348-project-shared";
import { PaginationBar } from "../../components/pagination_bar/PaginationBar";
import "./CompareMoviesPage.scss";
import { ChooseUsernamesSection } from "../../components/choose_usernames_section/ChooseUsernamesSection";
import { TempIdStringPair } from "../../types/TempIdStringPair";
import { FiltersSection } from "../../components/filters_section/FiltersSection";
import { axiosInstance } from "../../services/AxiosService";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { RootState } from "../../store";
import { useAppSelector } from "../../store/hooks";
import { CompareMovieItem } from "../../components/compare_movie_item/CompareMovieItem";
import { AxiosError, AxiosResponse } from "axios";

const CompareMoviesPage: FunctionComponent = (): ReactElement => {
	const [currentPage, setCurrentPage] = useState<number>(0);
	const [movieList, setMovieList] = useState<GetCompareMoviesResponse>([]);
	const [chosenUsernames, setChosenUsernames] = useState<TempIdStringPair[]>([
		{ tempId: 1, value: "" },
		{ tempId: 2, value: "" },
	]);
	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);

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

	const [compareMovieOptions, setCompareMovieOptions] =
		useState<CompareMovieOptionsModel>({
			showMoviesWithNoRating: true,
		});

	const [useAdvancedTextSearch, setUseAdvancedTextSearch] =
		useState<boolean>(false);

	const handleCompareMovies = async (): Promise<void> => {
		if (!userState.uid || !chosenUsernames || !chosenUsernames[0].value)
			return;
		axiosInstance({
			method: "GET",
			url: "/movies/compare",
			params: {
				userId: userState.uid,
				usernames: chosenUsernames.map(
					(username: TempIdStringPair): string => username.value
				),
				filters: JSON.stringify(filters),
			},
			headers: {
				Authorization: `Bearer ${userState.accessToken}`,
			},
		})
			.then((response: AxiosResponse<GetCompareMoviesResponse>): void => {
				setMovieList(response.data);
			})
			.catch((error: AxiosError<GetCompareMoviesResponse>): void => {
				throw error;
			});
	};

	return (
		<div className="compare-movies-page__div">
			<ChooseUsernamesSection
				usernames={chosenUsernames}
				setUsernames={setChosenUsernames}
				compareMovieOptions={compareMovieOptions}
				setCompareMovieOptions={setCompareMovieOptions}
			/>

			<FiltersSection
				filters={filters}
				setFilters={setFilters}
				useAdvancedTextSearch={useAdvancedTextSearch}
				setUseAdvancedTextSearch={setUseAdvancedTextSearch}
			/>

			<button
				className="search-with-filters__button"
				onClick={handleCompareMovies}>
				Compare
			</button>
			<div className="movie-items-container__div">
				{movieList.map(
					(movieElement: CompareMovieModel): ReactElement => {
						if (
							(compareMovieOptions?.showMoviesWithNoRating &&
								movieElement.userRatings.length ===
									chosenUsernames.length) ||
							!compareMovieOptions?.showMoviesWithNoRating
						) {
							return (
								<CompareMovieItem
									movieElement={movieElement}
									key={movieElement.id}
								/>
							);
						} else {
							return <></>;
						}
					}
				)}
			</div>
			<PaginationBar
				numOfPages={10}
				onIndexChange={setCurrentPage}
			/>
		</div>
	);
};

export { CompareMoviesPage };
