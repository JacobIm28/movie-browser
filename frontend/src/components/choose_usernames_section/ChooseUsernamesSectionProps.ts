import { ReactNode } from "react";
import { TempIdStringPair } from "../../types/TempIdStringPair";
import { CompareMovieOptionsModel } from "cs-348-project-shared";

export interface ChooseUsernamesSectionProps {
	usernames: TempIdStringPair[];
	setUsernames: (newUsernames: TempIdStringPair[]) => void;
	compareMovieOptions: CompareMovieOptionsModel;
	setCompareMovieOptions: (
		newCompareMovieOptionsModel: CompareMovieOptionsModel
	) => void;
	children?: ReactNode;
}
