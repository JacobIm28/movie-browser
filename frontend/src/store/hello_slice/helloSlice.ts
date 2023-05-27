import { PayloadAction, Slice, createSlice } from "@reduxjs/toolkit";
import { HelloState } from "./helloSliceTypes";
import { Reducer } from "@reduxjs/toolkit";

const helloSlice: Slice<HelloState> = createSlice({
	name: "hello",
	initialState: {
		value: 0,
	},
	reducers: {
		incrementByAmount: (state, action: PayloadAction<number>): void => {
			state.value += action.payload;
		},
	},
});

export const helloSliceReducer: Reducer<HelloState> = helloSlice.reducer;

export const { incrementByAmount } = helloSlice.actions;
