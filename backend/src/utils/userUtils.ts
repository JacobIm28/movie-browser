import db from '../db/db.config.ts'
import bcrypt from 'bcrypt'

const SALT_ROUNDS = 10

// Allows a user to create an account
export async function registerUser(email: string, password: string, dateOfBirth: Date): Promise<any> {
  try {
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const registerUserQuery = 'INSERT INTO Users(email, passwordHash, dateOfBirth) VALUES($1, $2, $3)'
    await db.query(registerUserQuery, [email, passwordHash, dateOfBirth.toISOString()])
    return null
  } catch (err) {
    return err
  }
}

// Allows a user to login to their account
export async function loginUser(email: string, password: string): Promise<any> {
  try {
    const findUserQuery = 'SELECT * FROM Users WHERE email = $1'
    const result = await db.query(findUserQuery, [email])
    const user = result.rows[0]

    const passwordMatch = await bcrypt.compare(password, user.passwordHash)
    if (passwordMatch) {
      return user
    }
    return null
  } catch (err) {
    return err
  }
}

export default {
    registerUser,
    loginUser
}