import db from "../db/db.config";
import { IReview } from "../types";

export async function getReviews(id: number) {
  try {
    const query = `SELECT * FROM reviews WHERE id = $1`;
    const results = await db.query(query, [id]);
    return results.rows;
  } catch (e) {
    console.log(e);
    return e;
  }
}

export async function addReview(review: IReview) {
  try {
    const query = `INSERT INTO reviews (uid, id, rating, description) VALUES ($1, $2, $3, $4)`;
    const results = await db.query(query, Object(review).values());
    return results.rows;
  } catch (e) {
    console.log(e);
    return e;
  }
}

export async function deleteReview(uid: number, id: number) {
  try {
    const query = `DELETE FROM review WHERE uid = $1 AND id = $2`;
    const values = [uid, id];
    const results = await db.query(query, values);
    return results.rows;
  } catch (e) {
    console.log(e);
    return e;
  }
}

export default {
  getReviews, 
  addReview, 
  deleteReview
};
