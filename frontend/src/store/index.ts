import { settingsSliceReducer } from "./settings_slice/settingsSlice";
import { configureStore } from "@reduxjs/toolkit";
import { helloSliceReducer } from "./hello_slice/helloSlice";

const store = configureStore({
	reducer: {
		hello: helloSliceReducer,
		settings: settingsSliceReducer,
	},
});

export { store };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
