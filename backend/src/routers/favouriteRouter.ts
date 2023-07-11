import express from "express";
import { addFavourite, deleteFavourite, getUserFavourites } from "../utils/favouritesUtils";

const favouriteRouter = express.Router();

favouriteRouter.get("/", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const favourites = await getUserFavourites(uid);
      res.status(200).json(favourites);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

favouriteRouter.post("/new", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const { id } = req.body;
      const newFavourite = await addFavourite(uid, id);
      res.status(200).json(newFavourite);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

favouriteRouter.delete("/delete", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const { id } = req.body;
      const deletedFavourite = await deleteFavourite(uid, id);
      res.status(200).json(deletedFavourite);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

export { favouriteRouter };
