import express from 'express';
import movieUtils from './utils/movieUtils';
import cors from 'cors';
import dotenv from 'dotenv';
import {
  setupDb,
} from './db/db.setup';
import { userRouter } from './routers/user'
import middleware from './middleware';
import { movieRouter } from './routers/movieRouter';

const corsOptions = cors({
  origin: ['http://localhost:8080'],
});
dotenv.config();

const app = express();
app.use(corsOptions);
app.use(express.json());
app.use(middleware.authChecker);

app.get('/movies', movieRouter);
app.use('/users', userRouter);

setupDb().then(() => {
  console.log('Database setup complete');
}).catch((e) => {
  console.log(e);
});

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
