import React, { FunctionComponent, ReactElement } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { DarkModeFill400, LightModeFill400 } from "../../assets/logos";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { RootState } from "../../store";
import { settingsSliceActions } from "../../store/settings_slice/settingsSlice";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";
import { userSliceActions } from "../../store/user_slice/userSlice";
import "./TopBar.scss";

const TopBar: FunctionComponent = (): ReactElement => {
	const navigate: NavigateFunction = useNavigate();
	const userState: UserSliceState = useAppSelector(
		(storeState: RootState): UserSliceState => {
			return storeState.user;
		}
	);
	const settingsState: SettingsSliceState = useAppSelector(
		(storeState: RootState) => {
			return storeState.settings;
		}
	);
	const dispatch = useAppDispatch();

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
				<button
					className="item-text__button"
					onClick={(): void => navigate("/")}>
					Home
				</button>
				<button
					className="item-text__button"
					onClick={(): void => navigate("/trending")}>
					Trending
				</button>
				{userState.accessToken !== undefined && (
					<button
						className="item-text__button"
						onClick={(): void => navigate("/recommended")}>
						Recommended
					</button>
				)}

				<button
					className="item-text__button"
					onClick={(): void => navigate("/compare")}>
					Compare
				</button>
			</div>
			<div className="left-right-container__div">
				<button
					className="icon__button"
					onClick={(): void => {
						dispatch(
							settingsSliceActions.toggleDarkMode(undefined)
						);
					}}>
					{settingsState.darkmode ? (
						<img
							className="button-icon__img"
							src={LightModeFill400}></img>
					) : (
						<img
							className="button-icon__img"
							src={DarkModeFill400}></img>
					)}
				</button>
				<div className="dropdown__div">
					<button className="dropdown-text__button">
						{userState.username === undefined
							? "My Account"
							: userState.username}
					</button>
					<div className="dropdown-content__div">
						{userState.username === undefined ? (
							<>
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
							</>
						) : (
							<div className="dropdown-item-container__div">
								<button
									onClick={(): void => {
										localStorage.removeItem("accessToken");
										dispatch(
											userSliceActions.setUser({
												accessToken: undefined,
												uid: undefined,
												username: undefined,
											})
										);
									}}
									className="dropdown-text__button">
									Logout
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export { TopBar };
