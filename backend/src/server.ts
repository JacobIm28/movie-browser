import express from "express";
import MovieController from "./controllers/MovieController";
import { createMovieTable } from "./db/db.setup";
import { updateDb } from "./updateDb";
import cors from 'cors'
import dotenv from 'dotenv'

const corsOptions = cors({
  origin: ["http://localhost:8080"]
});
dotenv.config()


const app = express();
app.use(corsOptions);

app.get("/movies", MovieController["/movies"].get);

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
  // createMovieTable();
  updateDb();
});


