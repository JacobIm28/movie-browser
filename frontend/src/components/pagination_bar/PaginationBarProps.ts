import { ReactNode } from "react";

export interface PaginationBarProps {
	numOfPages: number;
	onIndexChange?: (newIndex: number) => void;
	children?: ReactNode;
}
