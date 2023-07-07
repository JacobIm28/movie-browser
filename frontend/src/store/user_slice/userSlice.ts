import { PayloadAction, Reducer, Slice, createSlice } from "@reduxjs/toolkit";
import { UserSliceState } from "./userSliceTypes";

const userSlice: Slice<UserSliceState> = createSlice({
	name: "user",
	initialState: {
		accessToken: undefined,
		username: undefined,
	} as UserSliceState,
	reducers: {
		setUser: (state, action: PayloadAction<UserSliceState>): void => {
			state.accessToken = action.payload.accessToken;
			state.uid = action.payload.uid;
			state.username = action.payload.username;
		},
		setAccessToken: (
			state,
			action: PayloadAction<string | undefined>
		): void => {
			state.accessToken = action.payload;
		},
		setUsername: (
			state,
			action: PayloadAction<string | undefined>
		): void => {
			state.username = action.payload;
		},
		setUid: (state, action: PayloadAction<number | undefined>): void => {
			state.uid = action.payload;
		},
	},
});

export const userSliceReducer: Reducer<UserSliceState> = userSlice.reducer;
export const userSliceActions = userSlice.actions;
