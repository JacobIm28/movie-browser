import db from '../db/db.config'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { UserDetails, PostCreateAccountResponse, PostLoginResponse } from 'cs-348-project-shared'

const SALT_ROUNDS = 10
const TOKEN_SECRET = '2711d4cde13f25c3b0a4c09c55efcdaabae355bf855c2971d77667d920a180216693a4ecc063b24357f2bcbbebb04552af8d6664db1f9358620393940fd519e3'

// Allows a user to create an account
async function registerUser(username: string, email: string, password: string, dateOfBirth: string): Promise<[PostCreateAccountResponse | null, any]> {
  try {
    const findUserQuery = 'SELECT * FROM users WHERE username = $1 OR email = $2'
    let result = await db.query(findUserQuery, [username, email])
    if (result.rows.length > 0) {
      return [null, 'User already exists']
    }

    let uid = 1
    do {
      uid = 10000 + Math.floor(Math.random() * 90000)
      result = await db.query('SELECT * FROM users WHERE uid = $1', [uid])
    } while (result.rows.length > 0)
  
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const registerUserQuery = 'INSERT INTO users (uid, username, password, email, date_of_birth) VALUES($1, $2, $3, $4, $5)'
    await db.query(registerUserQuery, [uid, username, passwordHash, email, dateOfBirth])

    const loginResult = await loginUser(username, password)
    return loginResult
  } catch (err) {
    console.error(err)
    return [null, err]
  }
}

// Allows a user to login to their account
async function loginUser(username: string, password: string): Promise<[PostLoginResponse | null, any]> {
  try {
    const findUserQuery = 'SELECT * FROM users WHERE username = $1'
    const result = await db.query(findUserQuery, [username])
    if (result.rows.length === 0) {
      return [null, 'User not found']
    }

    const user = result.rows[0]
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return [null, 'Incorrect password']
    }
  
    delete user.password
    const token = jwt.sign(user, TOKEN_SECRET)
    const addTokenQuery = 'INSERT INTO tokens (token, uid) VALUES($1, $2)'
    await db.query(addTokenQuery, [token, user.uid])

    return [{ token, uid: user.uid }, null]
  } catch (err) {
    console.error(err)
    return [null, err]
  }
}

// Allows a user to update their password
async function updatePassword(email: string, newPassword: string): Promise<any> {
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

// Fetches a user's details using a JWT token
async function fetchUserDetails(token: string): Promise<[UserDetails | null, any]> {
  try {
    const findUserQuery = 'SELECT * FROM tokens WHERE token = $1'
    let result = await db.query(findUserQuery, [token])
    if (result.rows.length === 0) {
      return [null, 'Invalid token']
    }

    const uid = result.rows[0].uid
    const findUserDetailsQuery = 'SELECT * FROM users WHERE uid = $1'
    result = await db.query(findUserDetailsQuery, [uid])
    if (result.rows.length === 0) {
      return [null, 'User does not exist']
    }

    const user = result.rows[0]
    delete user.password
    return [user, null]
  } catch (err) {
    console.error(err)
    return [null, err]
  }
}

export default {
    registerUser,
    loginUser,
    updatePassword,
    fetchUserDetails
}