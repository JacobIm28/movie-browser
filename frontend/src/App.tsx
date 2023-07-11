import React, { FunctionComponent, ReactElement, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/home_page/HomePage";
import { LoginPage } from "./pages/login_page/LoginPage";
import { RecommendedPage } from "./pages/recommended_page/RecommendedPage";
import { TopBar } from "./components/top_bar/TopBar";
import { Footer } from "./components/footer/Footer";
import { CreateAccountPage } from "./pages/create_account_page/CreateAccountPage";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { SettingsSliceState } from "./store/settings_slice/settingsSliceTypes";
import { RootState } from "./store";
import { CompareMoviesPage } from "./pages/compare_movies_page/CompareMoviesPage";
import { axiosInstance } from "./services/AxiosService";
import { AxiosResponse } from "axios";
import { GetCurrentUserResponse } from "cs-348-project-shared";
import { userSliceActions } from "./store/user_slice/userSlice";
import { UserSliceState } from "./store/user_slice/userSliceTypes";
import "./App.scss";
import { TrendingPage } from "./pages/trending_page/TrendingPage";

const App: FunctionComponent = (): ReactElement => {
	const settingsState: SettingsSliceState = useAppSelector(
		(storeState: RootState): SettingsSliceState => {
			return storeState.settings;
		}
	);
	const dispatch = useAppDispatch();

	useEffect((): void => {
		const accessToken: string | null = localStorage.getItem("accessToken");
		if (accessToken != null) {
			axiosInstance
				.get("users/current", {
					headers: {
						Authorization: `Bearer ${accessToken}`,
					},
				})
				.then(
					(response: AxiosResponse<GetCurrentUserResponse>): void => {
						const responseData: GetCurrentUserResponse =
							response.data as GetCurrentUserResponse;
						dispatch(
							userSliceActions.setUser({
								accessToken: accessToken,
								username: responseData.username,
								uid: responseData.uid,
							} as UserSliceState)
						);
					}
				)
				.catch((): void => {
					localStorage.removeItem("accessToken");
				});
		}
	}, []);

	useEffect((): void => {
		if (settingsState.darkmode) {
			document.body.classList.remove("light-mode");
			document.body.classList.add("dark-mode");
		} else {
			document.body.classList.remove("dark-mode");
			document.body.classList.add("light-mode");
		}
	}, [settingsState]);

	return (
		<BrowserRouter>
			<div className="column__div">
				<div className="top-bar-container__div">
					<TopBar />
				</div>
				<div className="page-content-container__div">
					<Routes>
						<Route
							path="/"
							element={<HomePage />}
						/>
						<Route
							path="/createaccount"
							element={<CreateAccountPage />}
						/>
						<Route
							path="/login"
							element={<LoginPage />}
						/>
						<Route
							path="/recommended"
							element={<RecommendedPage />}
						/>
						<Route
							path="/compare"
							element={<CompareMoviesPage />}
						/>
						<Route
							path="/trending"
							element={<TrendingPage />}
						/>
					</Routes>
				</div>
				<div className="footer-container__div">
					<Footer />
				</div>
			</div>
		</BrowserRouter>
	);
};

export { App };
