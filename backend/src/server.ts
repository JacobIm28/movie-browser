import express from "express";
import movieUtils from "./utils/movieUtils";
import cors from "cors";
import dotenv from "dotenv";
import { setupDb } from "./db/db.setup";
import { userRouter } from "./routers/user";
import middleware from "./middleware";
import { movieRouter } from "./routers/movieRouter";

const port = 3000;

const allowedOrigins = ["http://localhost:8080", "http://localhost:3000"];

const corsOptions = cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg =
        "The CORS policy for this site does not " + "allow access from the specified Origin.";
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
});
dotenv.config();

const app = express();
app.use(corsOptions);
app.use(express.json());
app.use(middleware.authChecker);

app.use("/movies", movieRouter);
app.use("/users", userRouter);

setupDb()
  .then(() => {
    console.log("Database setup complete");
  })
  .catch((e) => {
    console.log(e);
  });

app.listen(port, () => {
  console.log("Server is listening on port " + port);
});
