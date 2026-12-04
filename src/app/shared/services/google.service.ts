import { inject, Injectable, signal } from '@angular/core';
import { GOOGLE_CLIENT_ID } from '../config';
import { IGoogleUser } from '../interfaces/google_user.interface';
import {jwtDecode} from 'jwt-decode';
import { HttpClient } from '@angular/common/http';    
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

const API_AUTH_URL = `${environment.apiUrl}/api/auth/google-auth`

declare const google:any

@Injectable({
  providedIn: 'root',
})
export class GoogleService {
  http: HttpClient = inject(HttpClient);
  router = inject(Router);

  googleUser = signal<IGoogleUser | null>(null);

  initializeGoogleSignIn() {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback:(response:any) => this.handleCredentials(response)
    });

    google.accounts.id.prompt();

    return google;
  };

  handleCredentials(response:any) {
    const idToken = response.credential;

    // send to our backend for verify
    console.log('Encoded Google JWT: ', response.credential);
    this.loginGoogle(idToken)
      .subscribe({
        next: (res) => {
          const decodedToken = jwtDecode(res.token) as IGoogleUser;
          console.log("Google User", decodedToken);
          this.googleUser.set(decodedToken);
          console.log(this.googleUser());
          localStorage.setItem("google_access_token", res.token);
          this.router.navigate(['welcome'])
        },
        error: (err: any) => console.log("Backend Error", console.error())
      })
  }

  loginGoogle(token: string) {
    return this.http.post<{token: string}>(`${API_AUTH_URL}`, {token});
  }
}
