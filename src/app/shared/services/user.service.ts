import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ICredentials, ILoggedInUser } from '../interfaces/user.interface';
import { environment } from '../../../environments/environment.development';
import { jwtDecode } from 'jwt-decode';

const API_URL_AUTH = `${environment.apiUrl}/api/auth`

@Injectable({
    providedIn: 'root',
})
// @Service()
export class UserService {
    http: HttpClient = inject(HttpClient);

    user = signal<ILoggedInUser | null>(null)

    constructor() {
    console.log("User Refresh Service");
    const access_token = localStorage.getItem('access_token')
    if (access_token) {
        const decodedTokenSubject = jwtDecode(access_token) as unknown as ILoggedInUser;
        this.user.set({
        username: decodedTokenSubject.username,
        email: decodedTokenSubject.email,
        roles: decodedTokenSubject.roles
        });
    }
    }

    loginUser(credentials: ICredentials) {
        return this.http.post<{ token: string, user: { username: string } }>(
            `${API_URL_AUTH}/login`,
            credentials
        )
    }

    logoutUser() {
        this.user.set(null);
        localStorage.removeItem("access_token");
    }

}