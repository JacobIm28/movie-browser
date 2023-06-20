import React, { FunctionComponent, ReactElement } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import "./TopBar.scss";

const TopBar: FunctionComponent = (): ReactElement => {
	const navigate: NavigateFunction = useNavigate();

	return (
		<div className="top-bar__div">
			<div className="left-right-container__div">
				<button
					className="title-text__button"
					onClick={(): void => {
						navigate("/");
					}}>
					My Movies
				</button>
			</div>
			<div className="left-right-container__div">
				<div className="dropdown__div">
					<button className="dropdown-text__button">
						My Account
					</button>
					<div className="dropdown-content__div">
						<div className="dropdown-item-container__div">
							<button
								onClick={(): void => {
									navigate("/createaccount");
								}}
								className="dropdown-text__button">
								Create Account
							</button>
						</div>
						<div className="dropdown-item-container__div">
							<button
								onClick={(): void => {
									navigate("/login");
								}}
								className="dropdown-text__button">
								Login
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export { TopBar };
