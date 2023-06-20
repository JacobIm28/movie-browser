import express from 'express';
import movieUtils from './utils/movieUtils';
import cors from 'cors';
import dotenv from 'dotenv';
import { updateDb } from './updateDb';

const corsOptions = cors({
  origin: ['http://localhost:8080']
});
dotenv.config();

const app = express();
app.use(corsOptions);

app.get('/movies', movieUtils.getMovies);

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
  // updateDb();
});
