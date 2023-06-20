import express from 'express';
import movieUtils from './utils/movieUtils';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './db/db.config';
import { createMovieTable, createUserTable, createReviewTable, createFavouriteTable } from './db/db.setup';

const corsOptions = cors({
  origin: ['http://localhost:8080']
});
dotenv.config();

const app = express();
app.use(corsOptions);

app.get('/movies', movieUtils.getMovies);

db.query(`SELECT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'users');`).then((res) => {
  // console.log(res)
  if (!res.rows[0].exists) {
    console.log('Creating tables')
    // createMovieTable();
    createUserTable();
    createReviewTable();
    createFavouriteTable();
  }
});

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
