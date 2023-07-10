import {
  GetCurrentUserResponse,
  PostCreateAccountRequest,
  PostCreateAccountResponse,
  PostLoginResponse
} from "cs-348-project-shared";
import { PostLoginRequest } from "cs-348-project-shared";
import express from "express";
import userUtils from "../utils/userUtils";
import { RequestWithUser } from "src/middleware";

const userRouter = express.Router();

userRouter.post("/createaccount", async (req, res) => {
  const requestBody: PostCreateAccountRequest = req.body as PostCreateAccountRequest;
  const { username, email, dateOfBirth, password } = requestBody;
  const [registerUserResponse, err] = await userUtils.registerUser(
    username,
    email,
    password,
    dateOfBirth
  );

  if (!registerUserResponse) {
    res.status(400).send(err);
  } else {
    res.status(200).send(registerUserResponse);
  }
});

userRouter.post("/login", async (req, res) => {
  const requestBody: PostLoginRequest = req.body as PostLoginRequest;
  const { username, password } = requestBody;
  const [loginUserResponse, err] = await userUtils.loginUser(username, password);

  if (!loginUserResponse) {
    res.status(400).send(err);
  } else {
    res.status(200).send(loginUserResponse);
  }
});

userRouter.post("/resetPassword", async (req, res) => {
  const { email, newPassword } = req.body;
  const err = await userUtils.updatePassword(email, newPassword);

  if (err) {
    res.status(400).send(err);
  } else {
    res.status(200).send("Password updated successfully");
  }
});

userRouter.get("/current", async (req, res) => {
  const user = (req as RequestWithUser).user as GetCurrentUserResponse | undefined;
  res.status(200).send(user);
});

export { userRouter };
