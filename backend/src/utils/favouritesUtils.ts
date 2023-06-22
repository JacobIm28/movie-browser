import db from "../db/db.config";
import { IFavourite } from "src/types";

export async function getFavourites(uid: number) {
  try {
    const query = `SELECT * FROM favourites WHERE uid = $1`;
    const results = await db.query(query, [uid]);
    return results.rows;
  } catch (e) {
    console.log(e);
    return e;
  }
}

export async function addFavourite(favourite: IFavourite) {
  try {
    const query = `INSERT INTO favourites (uid, id) VALUES ($1, $2)`;
    const results = await db.query(query, Object(favourite).values());
    return results.rows;
  } catch (e) {
    console.log(e);
    return e;
  }
}

export async function deleteFavourite(favourite: IFavourite) {
  try {
    const query = `DELETE FROM favourites WHERE uid = $1 AND id = $2`;
    const results = await db.query(query, Object(favourite).values());
    return results.rows;
  } catch (e) {
    console.log(e);
    return e;
  }
}

export default {
  getFavourites,
  addFavourite,
  deleteFavourite
}
