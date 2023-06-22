import React, { FunctionComponent, ReactElement, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./components/home_page/HomePage";
import { LoginPage } from "./components/login_page/LoginPage";
import { TopBar } from "./components/top_bar/TopBar";
import { Footer } from "./components/footer/Footer";
import { CreateAccountPage } from "./components/create_account_page/CreateAccountPage";
import "./App.scss";

const App: FunctionComponent = (): ReactElement => {
	useEffect(() => {
		document.body.classList.add("dark-mode");
	}, []);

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
