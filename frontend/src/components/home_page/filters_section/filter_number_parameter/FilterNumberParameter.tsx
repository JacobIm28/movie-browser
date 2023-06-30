import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	RefObject,
	createRef,
} from "react";
import { FilterNumberParameterProps } from "./FilterNumberParameterProps";
import "./FilterNumberParameter.scss";

const FilterNumberParameter: FunctionComponent<FilterNumberParameterProps> = (
	props: FilterNumberParameterProps
): ReactElement => {
	const numberParameterRef: RefObject<HTMLInputElement> = createRef();

	return (
		<div className="filter-number-parameter__div">
			<p className="descriptor__p">{props.numberParameterLabel}:</p>
			<input
				className="textbox-number__input"
				type="number"
				value={props.numberParameter}
				disabled={props.numberParameter === undefined}
				ref={numberParameterRef}
				onChange={(e: ChangeEvent<HTMLInputElement>): void =>
					props.setNumberParameter(e.target.valueAsNumber)
				}
			/>
			<button
				className="enable-disable-param__button"
				onClick={(): void => {
					props.setNumberParameter(
						props.numberParameter === undefined
							? numberParameterRef.current?.valueAsNumber
							: undefined
					);
				}}>
				{props.numberParameter === undefined
					? "Filter with this parameter."
					: "Do not filter with this parameter."}
			</button>
		</div>
	);
};

export { FilterNumberParameter };
