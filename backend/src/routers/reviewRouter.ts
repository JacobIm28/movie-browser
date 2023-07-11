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

reviewRouter.post("/update", async (req, res) => {
  try {
    if (req?.user?.uid) {
      const uid = req.user.uid;
      const { id, rating } = req.body;
      const updatedReview = await addReview(uid, id, rating);
      res.status(200).json(updatedReview);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

reviewRouter.delete("/delete", async (req, res) => {
  try {
    if (req?.user?.uid && typeof req.query.id == "string") {
      const uid = req.user.uid;
      const id = req.query.id;
      const deletedReview = await deleteReview(uid, parseInt(id));
      res.status(200).json(deletedReview);
    } else {
      throw new Error("Not authorized");
    }
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

export { reviewRouter };
