import db from "../db/db.config";
import { IFavourite } from "../types";

//Adds review to database
export async function addFavourite(uid: number, id: number): Promise<any> {
  try {
    const query = `INSERT INTO favourites VALUES(${uid}, ${id}) ON CONFLICT (uid, id) DO NOTHING;`;
    await db.query(query);
    return { id: id, uid: uid } as IFavourite;
  } catch (err) {
    return err;
  }
}

export async function deleteFavourite(uid: number, id: number): Promise<any> {
  try {
    const query = `DELETE FROM favourites WHERE uid = ${uid} AND id = ${id}`;
    await db.query(query);
    return { id: id, uid: uid } as IFavourite;
  } catch (err) {
    return err;
  }
}

export async function getUserFavourites(uid: string): Promise<any> {
  try {
    const query = `SELECT * FROM favourites WHERE uid = ${uid}`;
    const result = await db.query(query);
    return result.rows;
  } catch (err) {
    return err;
  }
}

export default {
  addFavourite,
  deleteFavourite,
  getUserFavourites
};
