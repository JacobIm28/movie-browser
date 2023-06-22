import db from '../db/db.config';

import * as types from '../types';

//Adds review to database
export async function addFavourite(uid: number, id: number): Promise<any> {
  try {
    const query = `INSERT INTO Favourites VALUES(${uid}, ${id})`;
    await db.query(query);
    return {id: id, uid: uid} as types.IFavourite;
  } catch (err) {
    return err;
  }
}

export async function deleteFavourite(uid: number, id: number): Promise<any> {
    try {
        const query = `DELETE FROM Favourites WHERE uid = ${uid} AND id = ${id}`;
        await db.query(query);
        return {id: id, uid: uid} as types.IFavourite;
    } catch (err) {
        return err;
    }
}

export async function getUserFavourites(uid: number): Promise<any> {
    try {
        const query = `SELECT * FROM Favourites WHERE uid = ${uid}`;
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