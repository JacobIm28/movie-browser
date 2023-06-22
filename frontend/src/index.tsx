import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { Provider } from "react-redux";
import { store } from "./store";
import "./index.scss";

const root = ReactDOM.createRoot(
	document.getElementById("root") as HTMLElement
);

document.body.style;

root.render(
	<React.StrictMode>
		<Provider store={store}>
			<App></App>
		</Provider>
	</React.StrictMode>
);
