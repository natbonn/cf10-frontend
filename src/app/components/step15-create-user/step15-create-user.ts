import { Component, inject } from '@angular/core';
import { 
  FormArray, 
  FormControl, 
  FormGroup, 
  ReactiveFormsModule, 
  Validators 
} from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { IUser } from '../../shared/interfaces/user.interface';
import { UserService } from '../../shared/services/user.service';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule
  ],
  selector: 'app-step15-create-user',
  styleUrl: './step15-create-user.css',
  templateUrl: './step15-create-user.html',
})
export class Step15CreateUser {
  userService = inject(UserService);

  form = new FormGroup({
    username: new FormControl('', Validators.required),
    firstname: new FormControl(''),
    lastname: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    address: new FormGroup({
      area: new FormControl(''),
      street: new FormControl('')
    }),
    phone: new FormArray([
      new FormGroup({
        number: new FormControl(''),
        type: new FormControl('')
      })
    ])
  })

  phone = this.form.get('phone') as FormArray

  addPhone() {
    this.phone.push(
      new FormGroup({
        number: new FormControl(),
        type: new FormControl()
      })
    )
  }

  removePhone(index: number) {
    this.phone.removeAt(index);
  }

  submit() {
    console.log(this.form.value);

    const user = this.form.value as IUser;
    this.userService.registerUser(user)
      .subscribe({
        next: (response) => {
          this.form.reset()
          console.log(response)
        },
        error: (error) => {
          console.log("Error in create", error)
        }
      })
  };
}


