import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ICredentials, ILoggedInUser, IRole, IUser } from '../interfaces/user.interface';
import { environment } from '../../../environments/environment.development';
import { jwtDecode } from 'jwt-decode';
import {Router} from '@angular/router'

const API_URL_AUTH = `${environment.apiUrl}/api/auth`;
const API_URL_USER = `${environment.apiUrl}/api/users`;

@Injectable({
    providedIn: 'root',
})
// @Service()
export class UserService {
    http: HttpClient = inject(HttpClient);
    router = inject(Router);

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

            this.router.navigate(['welcome']);
        }

    }

    loginUser(credentials: ICredentials) {
        return this.http.post<{ token: string, user: { username: string } }>(
            `${API_URL_AUTH}/login`,
            credentials
        )
    }

    registerUser(user: IUser) {
        return this.http.post<IUser>(
            `${API_URL_USER}`, user
        )
    }

    getUserByEmail(email: string) {
        return this.http.get<IUser>(
            `${API_URL_USER}/email/${email}`
        )
    }

    checkUserLogin(token: string) {
        const access_token = token;
        localStorage.setItem('access_token', access_token)

        const decodedTokenSubject = jwtDecode(access_token) as unknown as ILoggedInUser;

        this.user.set({
            username: decodedTokenSubject.username,
            email: decodedTokenSubject.email,
            roles: decodedTokenSubject.roles
        });

        // console.log(decodedTokenSubject);
        // Κάθε refresh μας πάει στη σελίδα welcome - αναλόγως τι θέλουμε στην εφαρμογή μας
        this.router.navigate(['welcome']);
    }

    logoutUser() {
        this.user.set(null);
        localStorage.removeItem("access_token");
        this.router.navigate(['user-login-example']);
    }

    isTokenExpired() {
        const token = localStorage.getItem("access_token");

        if (!token) return true;

        try {
            const decoded: any = jwtDecode(token);
            console.log(decoded);
            const exp = decoded.exp;
            const now = Math.floor(Date.now()/1000)
            return exp < now
        } catch (e) {
            return true;
        }

    }

    hasAdminRole() {
        const userRoles: IRole[] | undefined = this.user()?.roles;
        const hasPermision = userRoles?.some((r:IRole) => r.role==="ADMIN" && r.active);

        if (this.user() && hasPermision) {
            return true;
        }

        return false;
    }

}