import express from 'express';
import userUtils from '../utils/userUtils';

const userRouter = express.Router();

userRouter.post('/register', async (req, res) => {
  const { username, email, dateOfBirth, password } = req.body;
  const err = await userUtils.registerUser(username, email, password, dateOfBirth);

  if (err) {
    res.status(400).send(err)
  } else {
    res.status(200).send('User registered successfully')
  }
});

userRouter.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const [userToken, err] = await userUtils.loginUser(username, password);

  if (err) {
    res.status(400).send(err)
  } else {
    res.status(200).send({ token: userToken })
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

export {
  userRouter
}
