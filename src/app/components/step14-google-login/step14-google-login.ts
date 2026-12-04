import { Component, inject } from '@angular/core';
import { GoogleService } from '../../shared/services/google.service';

declare let google:any

@Component({
  imports: [],
  selector: 'app-step14-google-login',
  styleUrl: './step14-google-login.css',
  templateUrl: './step14-google-login.html',
})
export class Step14GoogleLogin {
  googleService = inject(GoogleService);

  ngOnInit(){
    google = this.googleService.initializeGoogleSignIn();

    google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      {
        theme: "outline",
        size: "large",
        logo_alignment: "center",
        width: "50"
      }
    )
  }
}
