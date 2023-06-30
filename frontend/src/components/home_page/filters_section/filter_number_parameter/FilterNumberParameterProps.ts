import { ReactNode } from "react";

export interface FilterNumberParameterProps {
	numberParameterLabel: string;
	numberParameter?: number;
	setNumberParameter: (newNumberParameter?: number) => void;
	children?: ReactNode;
}
