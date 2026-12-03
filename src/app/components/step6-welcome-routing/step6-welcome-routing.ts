import { Component, inject } from '@angular/core';
import { UserService } from '../../shared/services/user.service';

@Component({
  imports: [],
  selector: 'app-step6-welcome-routing',
  styleUrl: './step6-welcome-routing.css',
  templateUrl: './step6-welcome-routing.html',
})
export class Step6WelcomeRouting {
  userService = inject(UserService);
  user = this.userService.user;
}
