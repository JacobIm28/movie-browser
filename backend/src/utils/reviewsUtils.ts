import db from '../db/db.config';

import * as types from '../types';

//Adds review to database
export async function addReview(uid: number, id: number, rating: number, description: string): Promise<any> {
  try {
    const query = `INSERT INTO Reviews VALUES(${uid}, ${id}, ${rating}, '${description}')`;
    await db.query(query);
    return {id: id, uid: uid, rating: rating, description: description} as types.IReview;
  } catch (err) {
    return err;
  }
}

export async function updateReview(uid: number, id: number, rating: number, description: string): Promise<any> {
  try {
    const query = `UPDATE Reviews SET rating = ${rating}, description = '${description}' WHERE uid = ${uid} AND id = ${id}`;
    await db.query(query);
    return {id: id, uid: uid, rating: rating, description: description} as types.IReview;
  } catch (err) {
    return err;
  }
}

export async function deleteReview(uid: number, id: number): Promise<any> {
    try {
        const query = `DELETE FROM Reviews WHERE uid = ${uid} AND id = ${id}`;
        await db.query(query);
        return {id: id, uid: uid} as types.IReview;
    } catch (err) {
        return err;
    }
}

export async function getUserReviews(uid: number): Promise<any> {
    try {
        const query = `SELECT * FROM Reviews WHERE uid = ${uid}`;
        const result = await db.query(query);
        return result.rows;
    } catch (err) {
        return err;
    }
}



export default {
    addReview,
    updateReview,
    deleteReview,
    getUserReviews
};