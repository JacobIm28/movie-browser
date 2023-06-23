import express from 'express';
import movieUtils from './utils/movieUtils';
import cors from 'cors';
import dotenv from 'dotenv';

import {
  setupDb,
} from './db/db.setup';

const corsOptions = cors({
  origin: ['http://localhost:8080'],
});
dotenv.config();

const app = express();
app.use(corsOptions);

app.get('/movies', movieUtils.getMovies);

setupDb().then(() => {
  console.log('Database setup complete');
}).catch((e) => {
  console.log(e);
});

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
