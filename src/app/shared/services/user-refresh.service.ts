import { inject, Injectable } from '@angular/core';
import { UserService } from './user.service';
import { ILoggedInUser } from '../interfaces/user.interface';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})


// στην πράξη δεν χρησιμοποιείται, το έχουμε ως παράδειγμα
// η κανονική χρήση γίνεται στο user.service.ts το οποίο αλλάξαμε από @Service σε @Injectable και με constructor.
export class UserRefreshService {
  userService = inject(UserService);
  user = this.userService.user;


  constructor() {
    console.log("User Refresh Service  222222222");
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

  readMe(){
    console.log("Read Refresh Service");
  }
}
