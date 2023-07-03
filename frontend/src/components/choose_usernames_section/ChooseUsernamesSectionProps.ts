import { ReactNode } from "react";
import { TempIdStringPair } from "../../types/TempIdStringPair";

export interface ChooseUsernamesSectionProps {
	usernames: TempIdStringPair[];
	setUsernames: (newUsernames: TempIdStringPair[]) => void;
	children?: ReactNode;
}
