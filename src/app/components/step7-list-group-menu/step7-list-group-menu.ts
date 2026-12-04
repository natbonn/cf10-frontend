import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../shared/services/user.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-step7-list-group-menu',
  styleUrl: './step7-list-group-menu.css',
  templateUrl: './step7-list-group-menu.html',
})
export class Step7ListGroupMenu {
  userService = inject(UserService);

  menu = [
    { text: "Step2 Person Table", routerLink: 'person-table-example' },
    { text: "Step3 Component Input", routerLink: 'component-input-example' },
    { text: "Step4 @for directive", routerLink: 'for-directive-example' },
    { text: "Step5 Event Bind", routerLink: "event-bind-example" },
    { text: "Step8 Simple DataTable", routerLink: "simple-data-table-example" },
    { text: "Step9 Component Output", routerLink: "component-output-example" },
    { text: "Step10 Template Forms", routerLink: "template-driven-form" },
    { text: "Step11 Reactive Forms", routerLink: "reactive-form-example"},
    { text: "Step12 Http Client", routerLink: "http-client-service-example"},
    { text: "Step13 User Login", routerLink: "user-login-example"},
    { text: "Restricted Content", routerLink: "restricted-content-example"},
    { text: "Step14 Google Login", routerLink: "google-user-login"},
    { text: "Step15 Create User", routerLink: "create-user-example"}
  ]

  hasAdminRole() {
    return this.userService.hasAdminRole()
  }
}