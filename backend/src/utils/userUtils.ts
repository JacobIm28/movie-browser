import db from '../db/db.config'
import bcrypt from 'bcrypt'

const SALT_ROUNDS = 10

// Allows a user to create an account
export async function registerUser(username: string, password: string, dateOfBirth: string): Promise<any> {
  try {
    const findUserQuery = 'SELECT * FROM users WHERE username = $1'
    let result = await db.query(findUserQuery, [username])
    if (result.rows.length > 0) {
      return 'Username already exists'
    }
  
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const registerUserQuery = 'INSERT INTO users (username, password, dateOfBirth) VALUES($1, $2, $3)'
    await db.query(registerUserQuery, [username, passwordHash, dateOfBirth])
    return null
  } catch (err) {
    console.error(err)
    return err
  }
}

// Allows a user to login to their account
// Returns [user, error]
export async function loginUser(username: string, password: string): Promise<[any, any]> {
  try {
    const findUserQuery = 'SELECT * FROM users WHERE username = $1'
    const result = await db.query(findUserQuery, [username])
    if (result.rows.length === 0) {
      return [null, 'Username doe not exist']
    }

    const passwordMatch = await bcrypt.compare(password, result.rows[0].password)
    if (!passwordMatch) {
      return [null, 'Incorrect password']
    }
    return [result.rows[0], null]
  } catch (err) {
    console.error(err)
    return [null, err]
  }
}

// Allows a user to update their password
export async function updatePassword(username: string, newPassword: string): Promise<any> {
  try {
    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS)
    const updateUserQuery = 'UPDATE users SET password = $1 WHERE username = $2'
    const result = await db.query(updateUserQuery, [passwordHash, username])

    if (result.rows.length === 0) {
      return 'Unable to update user'
    }
    return null
  } catch (err) {
    console.error(err)
    return err
  }
}

export default {
    registerUser,
    loginUser,
    updatePassword
}