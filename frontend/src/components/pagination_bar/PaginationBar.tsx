import React, {
	FunctionComponent,
	ReactElement,
	useEffect,
	useState,
} from "react";
import "./PaginationBar.scss";
import { PaginationBarProps } from "./PaginationBarProps";

const PaginationBar: FunctionComponent<PaginationBarProps> = (
	props: PaginationBarProps
): ReactElement => {
	const { numOfPages, onIndexChange } = props;

	const paginationBarLength: number = 5;

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [baseIndex, setBaseIndex] = useState<number>(0);
	const [indexOffset, setIndexOffset] = useState<number>(0);

	const getSelectedIndex = (): number => {
		return baseIndex + indexOffset;
	};

	const setSelectedIndex = (newIndex: number): void => {
		if (newIndex < 0 || newIndex > numOfPages - 1) {
			return;
		}

		const middleIndex: number = Math.floor(paginationBarLength / 2);

		if (newIndex < middleIndex) {
			setBaseIndex(0);
			setIndexOffset(newIndex);
		} else if (newIndex > numOfPages - 1 - middleIndex) {
			setBaseIndex(numOfPages - paginationBarLength);
			setIndexOffset(newIndex - paginationBarLength);
		} else {
			setIndexOffset(middleIndex);
			setBaseIndex(newIndex - indexOffset);
		}
	};

	useEffect((): void => {
		if (onIndexChange !== undefined) {
			onIndexChange(getSelectedIndex());
		}
	}, [baseIndex, indexOffset]);

	return (
		<div className="pagination-bar__div">
			<button
				className="item__button"
				onClick={(): void => {
					setSelectedIndex(getSelectedIndex() - 1);
				}}>
				←
			</button>
			{Array.from(Array(paginationBarLength).keys()).map(
				(index: number): ReactElement => {
					return (
						<button
							className={
								index === indexOffset
									? "selected-item__button"
									: "item__button"
							}
							key={index}
							onClick={(): void => {
								setSelectedIndex(baseIndex + index);
							}}>
							{baseIndex + index + 1}
						</button>
					);
				}
			)}
			<button
				className="item__button"
				onClick={(): void => {
					setSelectedIndex(getSelectedIndex() + 1);
				}}>
				→
			</button>
		</div>
	);
};

export { PaginationBar };
