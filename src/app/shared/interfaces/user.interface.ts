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

export interface IUser {
    username: string;
    password: string;
    firstname?: string;
    lastname?: string;
    address?: {
        area?: string;
        street?: string
    };
    phone?: [{
        type?: string;
        number?: string;
    }]
}