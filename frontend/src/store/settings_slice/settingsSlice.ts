import { SettingsSliceState } from "./settingsSliceTypes";
import { Slice, createSlice } from "@reduxjs/toolkit";
import { Reducer } from "@reduxjs/toolkit";

const settingsSlice: Slice<SettingsSliceState> = createSlice({
	name: "settings",
	initialState: {
		darkmode: true,
	} as SettingsSliceState,
	reducers: {
		toggleDarkMode: (state): void => {
			state.darkmode = !state.darkmode;
		},
	},
});

export const settingsSliceReducer: Reducer<SettingsSliceState> =
	settingsSlice.reducer;

export const settingsSliceActions = settingsSlice.actions;
