export interface IRole {
    _id: string;
    role: string;
    description: string;
    active: boolean;
}

export interface ICredentials {
    username: string;
    password: string;
}

export interface ILoggedInUser {
    username: string;
    email: string;
    roles: IRole[];
}