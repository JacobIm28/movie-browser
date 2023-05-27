import { configureStore } from "@reduxjs/toolkit";
import { ToolkitStore } from "@reduxjs/toolkit/dist/configureStore";
import { helloSliceReducer } from "./hello_slice/helloSlice";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const store: ToolkitStore = configureStore({
	reducer: {
		helloSliceReducer,
	},
});

export { store };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
