import { FiltersModel } from "cs-348-project-shared";
import express from "express";
import { searchMovies, getDefaultMovies } from "../utils/movieUtils";

const movieRouter = express.Router();

movieRouter.get("/defaultMovies", async (req, res) => {
  const movies = await getDefaultMovies();
  if (movies) {
    res.status(200).send(movies);
  } else {
    res.status(400).send("Error getting default movies");
  }
});

movieRouter.get("/search", async (req, res) => {
  // req.query as FiltersModel;
  // const movies = await searchMovies();
  console.log(req.query);

});

export { movieRouter };
