import React, { ChangeEvent, FunctionComponent, ReactElement } from "react";
import { ChooseUsernamesSectionProps } from "./ChooseUsernamesSectionProps";
import { TempIdStringPair } from "../../types/TempIdStringPair";
import "./ChooseUsernamesSection.scss";

const ChooseUsernamesSection: FunctionComponent<ChooseUsernamesSectionProps> = (
	props: ChooseUsernamesSectionProps
): ReactElement => {
	const generateUniqueTempId = (): number => {
		if (props.usernames.length < 1) {
			return 1;
		}

		let candidateTempId: number =
			props.usernames[props.usernames.length - 1].tempId + 1;

		while (candidateTempId in props.usernames.map((i) => i.tempId)) {
			candidateTempId++;
		}

		return candidateTempId;
	};

	return (
		<div className="choose-usernames-section__div">
			<p className="title__p">Usernames to Compare:</p>
			{props.usernames.map(
				(tempIdStringPair: TempIdStringPair): ReactElement => {
					return (
						<input
							className="username-textbox__input"
							key={tempIdStringPair.tempId}
							value={tempIdStringPair.value}
							placeholder="Type Username Here"
							onChange={(
								e: ChangeEvent<HTMLInputElement>
							): void => {
								props.setUsernames(
									props.usernames.map(
										(
											innerTempIdStringPair: TempIdStringPair
										): TempIdStringPair => {
											if (
												innerTempIdStringPair.tempId ===
												tempIdStringPair.tempId
											) {
												return {
													tempId: tempIdStringPair.tempId,
													value: e.target.value,
												};
											} else {
												return innerTempIdStringPair;
											}
										}
									)
								);
							}}></input>
					);
				}
			)}
			<div className="button-bar__div">
				<button
					className="add-remove-person__button"
					onClick={(): void => {
						props.setUsernames([
							...props.usernames,
							{ tempId: generateUniqueTempId(), value: "" },
						]);
					}}>
					Add Username
				</button>
				<button
					className="add-remove-person__button"
					onClick={(): void => {
						if (props.usernames.length > 2) {
							props.setUsernames(props.usernames.slice(0, -1));
						}
					}}>
					Remove Last Username
				</button>
			</div>
			<p className="subtitle__p">Other Settings:</p>
			<div className="button-bar__div">
				<button
					className={
						props.compareMovieOptions.showMoviesWithNoRating
							? "selection-unselected__button"
							: "selection-selected__button"
					}
					onClick={(): void => {
						props.setCompareMovieOptions({
							...props.compareMovieOptions,
							showMoviesWithNoRating: false,
						});
					}}>
					Hide Movies with No Ratings
				</button>
				<button
					className={
						props.compareMovieOptions.showMoviesWithNoRating
							? "selection-selected__button"
							: "selection-unselected__button"
					}
					onClick={(): void => {
						props.setCompareMovieOptions({
							...props.compareMovieOptions,
							showMoviesWithNoRating: true,
						});
					}}>
					Show Movies with No Ratings
				</button>
			</div>
		</div>
	);
};

export { ChooseUsernamesSection };
