import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	useState,
} from "react";
import "./LoginPage.scss";
import axios, { AxiosError } from "axios";

const LoginPage: FunctionComponent = (): ReactElement => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [subtext, setSubtext] = useState("");

	return (
		<div className="login-page__div">
			<div className="login-container__div">
				<div className="container-item__div">
					<p className="main-title__p">Login</p>
					<p className="main-subtext__p">{subtext}</p>
				</div>

				<div className="container-item__div">
					<p className="description-text__p">Username:</p>
					<input
						className="main-text__input"
						type="text"
						value={username}
						placeholder="Username"
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							setUsername(e.target.value)
						}
					/>
				</div>

				<div className="container-item__div">
					<p className="description-text__p">Password:</p>
					<input
						className="main-text__input"
						type="password"
						value={password}
						placeholder="Password"
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							setPassword(e.target.value)
						}
					/>
				</div>

				<button
					className="main__button"
					onClick={async (): Promise<void> => {
						if (username === "") {
							setSubtext("Please enter your username.");
						} else if (password === "") {
							setSubtext("Please enter your email.");
						} else {
							try {
								const response = await axios.post(
									"http://localhost:3000/users/login",
									{
										username,
										password
									}
								);
								const token = response.data.token;
								localStorage.setItem("token", token);
								setSubtext("Logged in successfully!");
							} catch (e: unknown) {
								console.error(e);
								let message = undefined;
								if (e instanceof AxiosError) {
									message = e.response?.data;
								}
								setSubtext(message ?? "An error occurred. Please try again.");
							}
						}
					}}
				>
					Submit
				</button>
			</div>
		</div>
	);
};

export { LoginPage };
