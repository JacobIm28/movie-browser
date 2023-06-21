import db from '../db/db.config'
import bcrypt from 'bcrypt'

const SALT_ROUNDS = 10

// Allows a user to create an account
export async function registerUser(username: string, email: string, password: string, dateOfBirth: string): Promise<any> {
  try {
    const findUserQuery = 'SELECT * FROM users WHERE username = $1 OR email = $2'
    let result = await db.query(findUserQuery, [username, email])
    if (result.rows.length > 0) {
      return 'User already exists'
    }
  
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const registerUserQuery = 'INSERT INTO users (username, password, email, dateOfBirth) VALUES($1, $2, $3, $4)'
    await db.query(registerUserQuery, [username, passwordHash, email, dateOfBirth])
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
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const findUserQuery = 'SELECT * FROM users WHERE username = $1 AND password = $2'
    const result = await db.query(findUserQuery, [username, passwordHash])
    if (result.rows.length === 0) {
      return [null, 'Incorrect username or password']
    }

    return [result.rows[0], null]
  } catch (err) {
    console.error(err)
    return [null, err]
  }
}

// Allows a user to update their password
export async function updatePassword(email: string, newPassword: string): Promise<any> {
  try {
    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS)
    const updateUserQuery = 'UPDATE users SET password = $1 WHERE email = $2'
    const result = await db.query(updateUserQuery, [passwordHash, email])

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