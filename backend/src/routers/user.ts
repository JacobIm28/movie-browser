import { GetCurrentUserResponse, PostCreateAccountRequest, PostCreateAccountResponse, PostLoginResponse } from "cs-348-project-shared";
import { PostLoginRequest } from "cs-348-project-shared";
import express from 'express';
import userUtils from '../utils/userUtils';
import { RequestWithUser } from "src/middleware";

const userRouter = express.Router();

userRouter.post('/createaccount', async (req, res) => {
  const requestBody: PostCreateAccountRequest = req.body as PostCreateAccountRequest;
  const { username, email, dateOfBirth, password } = requestBody;
  const [token, err] = await userUtils.registerUser(username, email, password, dateOfBirth);

  if (!token) {
    res.status(400).send(err);
  } else {
    const responseBody: PostCreateAccountResponse = { token };
    res.status(200).send(responseBody);
  }
});

userRouter.post('/login', async (req, res) => {
  const requestBody: PostLoginRequest = req.body as PostLoginRequest;
  const { username, password } = requestBody;
  const [token, err] = await userUtils.loginUser(username, password);

  if (!token) {
    res.status(400).send(err)
  } else {
    const responseBody: PostLoginResponse = { token };
    res.status(200).send(responseBody);
  }
});

userRouter.post('/resetPassword', async (req, res) => {
  const { email, newPassword } = req.body;
  const err = await userUtils.updatePassword(email, newPassword);

  if (err) {
    res.status(400).send(err)
  } else {
    res.status(200).send('Password updated successfully')
  }
});

userRouter.get('/current', async (req, res) => {
  const user = (req as RequestWithUser).user;
  const responseBody: GetCurrentUserResponse = {
    username: user.username,
    email: user.email,
    dateOfBirth: user.dateOfBirth
  };
  res.status(200).send(responseBody);
});

export {
  userRouter
}
