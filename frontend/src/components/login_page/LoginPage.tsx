import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	useState,
} from "react";
import "./LoginPage.scss";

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

				<button className="main__button">Submit</button>
			</div>
		</div>
	);
};

export { LoginPage };
