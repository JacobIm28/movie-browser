import express from "express";
import { addReview, updateReview, deleteReview, getUserReviews } from "../utils/reviewsUtils";

const reviewRouter = express.Router();

reviewRouter.get("/", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const reviews = await getUserReviews(uid);
      res.status(200).json(reviews);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

reviewRouter.post("/new", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const { id, rating } = req.body;
      const newReview = await addReview(uid, id, rating);
      res.status(200).json(newReview);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

reviewRouter.post("/edit", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const { id, rating } = req.body;
      const updatedReview = await updateReview(uid, id, rating);
      res.status(200).json(updatedReview);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

// reviewRouter.post("/delete", async (req, res) => {});

export { reviewRouter };
