import express from 'express';
import MovieController from './controllers/MovieController';

const cors = require('cors');
const corsOptions = cors({
  origin: ["http://localhost:8080"]
});

const app = express();
app.use(corsOptions)
const movieController = new MovieController();

app.get('/movies', movieController.getMovies.bind(MovieController));

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
