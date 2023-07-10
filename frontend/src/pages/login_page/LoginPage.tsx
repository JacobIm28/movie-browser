import React, {
	ChangeEvent,
	FunctionComponent,
	ReactElement,
	useState,
} from "react";
import { AxiosError, AxiosResponse } from "axios";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../services/AxiosService";
import { PostLoginRequest, PostLoginResponse } from "cs-348-project-shared";
import "./LoginPage.scss";
import { useAppDispatch } from "../../store/hooks";
import { userSliceActions } from "../../store/user_slice/userSlice";
import { UserSliceState } from "../../store/user_slice/userSliceTypes";

const LoginPage: FunctionComponent = (): ReactElement => {
	const navigate: NavigateFunction = useNavigate();

	const dispatch = useAppDispatch();

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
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
							const loginRequest: PostLoginRequest = {
								username,
								password,
							};

							await axiosInstance
								.post("users/login", loginRequest)
								.then(
									(
										response: AxiosResponse<PostLoginResponse>
									): void => {
										const responseData: PostLoginResponse =
											response.data as PostLoginResponse;

										dispatch(
											userSliceActions.setUser({
												accessToken: responseData.token,
												username: username,
												uid: responseData.uid,
											} as UserSliceState)
										);
										localStorage.setItem(
											"accessToken",
											responseData.token
										);
										navigate("/");
									}
								)
								.catch((e: AxiosError): void => {
									setSubtext(e.message);
								});
						}
					}}>
					Submit
				</button>
			</div>
		</div>
	);
};

export { LoginPage };
