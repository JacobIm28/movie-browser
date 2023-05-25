import React, { FunctionComponent, ReactElement } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import "./TopBar.scss";

const TopBar: FunctionComponent = (): ReactElement => {
	const navigate: NavigateFunction = useNavigate();

	return (
		<div className="top-bar__div">
			<button
				className="title-text__button"
				onClick={(): void => {
					navigate("/");
				}}>
				Test
			</button>
		</div>
	);
};

export { TopBar };
