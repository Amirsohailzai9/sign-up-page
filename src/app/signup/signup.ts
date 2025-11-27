import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  fullName = '';
  email = '';
  password = '';

  register() {
    console.log('Registering:', this.fullName, this.email, this.password);
    // Here you can add real backend API call
  }
}
