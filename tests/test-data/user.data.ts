export type UserData = {

    username: string;
    password: string;
};

export const validUser: UserData = {
    username: `user_${Date.now()}`,
    password: `Test@123`
};

export const invalidUser: UserData = {
    username: '',
    password: ''
};