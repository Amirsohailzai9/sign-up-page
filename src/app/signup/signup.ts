import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';
import { UserService, SignupDto } from '../services/user.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterModule, NgIf],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  fullName = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';
  isSubmitting = false;

  constructor(private userService: UserService, private router: Router) {}

  register() {
    this.errorMessage = '';
    this.successMessage = '';
    this.isSubmitting = true;

    const user: SignupDto = {
      FullName: this.fullName,   // Match backend
      Email: this.email,
      Password: this.password
    };

    this.userService.signup(user).subscribe({
      next: () => {
        this.successMessage = 'Signup successful! Redirecting to Sign In...';
        this.isSubmitting = false;

        // Redirect after a short delay
        setTimeout(() => this.router.navigate(['/signin']), 1500);
      },
      error: (err) => {
        this.isSubmitting = false;

        if (err.error?.errors) {
          const messages = Object.values(err.error.errors).flat();
          this.errorMessage = messages.join(' ');
        } else {
          this.errorMessage = err.error?.message || 'Signup failed. Please try again.';
        }
      }
    });
  }
}
