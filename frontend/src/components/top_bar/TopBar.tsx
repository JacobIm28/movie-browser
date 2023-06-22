import React, { FunctionComponent, ReactElement } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import "./TopBar.scss";
import { DarkModeFill400, LightModeFill400 } from "../../assets/logos";
import { SettingsSliceState } from "../../store/settings_slice/settingsSliceTypes";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { RootState } from "../../store";
import { settingsSliceActions } from "../../store/settings_slice/settingsSlice";

const TopBar: FunctionComponent = (): ReactElement => {
	const navigate: NavigateFunction = useNavigate();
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
