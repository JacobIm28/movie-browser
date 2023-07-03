/**
 * POST users/createaccount
 */
export type PostCreateAccountRequest = {
    username: string,
    email: string,
    password: string,
    dateOfBirth: string,
};
