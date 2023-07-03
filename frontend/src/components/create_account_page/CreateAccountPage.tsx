import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	useState,
} from "react";
import "./CreateAccountPage.scss";
import axios from "axios";

const CreateAccountPage: FunctionComponent = (): ReactElement => {
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [dateOfBirth, setDateOfBirth] = useState("2000-01-01");
	const [subtext, setSubtext] = useState("");

	return (
		<div className="create-account-page__div">
			<div className="create-account-container__div">
				<div className="container-item__div">
					<p className="main-title__p">Create Account</p>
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
					<p className="description-text__p">Email:</p>
					<input
						className="main-text__input"
						type="text"
						value={email}
						placeholder="Email"
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							setEmail(e.target.value)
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
				<div className="container-item__div">
					<p className="description-text__p">Confirm Password:</p>
					<input
						className="main-text__input"
						type="password"
						value={confirmPassword}
						placeholder="Confirm Password"
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							setConfirmPassword(e.target.value)
						}
					/>
				</div>
				<div className="container-item__div">
					<p className="description-text__p">Date of Birth:</p>
					<input
						className="main-text__input"
						type="date"
						value={dateOfBirth}
						onChange={(e: ChangeEvent<HTMLInputElement>): void =>
							setDateOfBirth(e.target.value)
						}
					/>
				</div>
				<button
					className="main__button"
					onClick={async (): Promise<void> => {
						if (username === "") {
							setSubtext("Please provide a username.");
						} else if (email === "") {
							setSubtext("Please provide an email.");
						} else if (password === "") {
							setSubtext("Please provide a password.");
						} else if (confirmPassword === "") {
							setSubtext("Please confirm your password.");
						} else if (dateOfBirth === "") {
							setSubtext("Please provide your date of birth.");
						} else if (password !== confirmPassword) {
							setSubtext("Your passwords do not match.");
						} else {
							try {
								await axios.post(
									"http://localhost:3000/users/register",
									{
										username,
										email,
										password,
										dateOfBirth,
									}
								);
								setSubtext("Account created!");
							} catch (e) {
								console.error(e);
								setSubtext("An error occurred. Please try again.");
							}
						}
					}}>
					Submit
				</button>
			</div>
		</div>
	);
};

export { CreateAccountPage };
