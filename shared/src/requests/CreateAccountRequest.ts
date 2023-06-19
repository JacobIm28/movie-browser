/**
 * POST /createaccount
 */
export type CreateAccountRequest = {
    username: string,
    email: string,
    password: string,
    dateOfBirth: string,
};
