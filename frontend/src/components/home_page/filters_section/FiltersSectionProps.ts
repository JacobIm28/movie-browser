import { FiltersModel } from "cs-348-project-shared";
import { ReactNode } from "react";

export interface FiltersSectionProps {
	filters: FiltersModel;
	setFilters: (newFilters: FiltersModel) => void;
	children?: ReactNode;
}
