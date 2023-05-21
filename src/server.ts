import express from 'express';
import BaseController from './controllers/MovieController';

const app = express();
const MovieController = new MovieController();

app.get('/movies', MovieController.getMovies.bind(MovieController));

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});