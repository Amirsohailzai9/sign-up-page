// src/app/signin/signin.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { UserService, LoginDto } from '../services/user.service';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css']
})
export class SigninComponent {
  email = '';
  password = '';
  errorMessage = '';
  isSubmitting = false;

  constructor(private userService: UserService, private router: Router) {}

  login() {
    this.errorMessage = '';
    this.isSubmitting = true;

    const credentials: LoginDto = { Email: this.email, Password: this.password };

    this.userService.login(credentials).subscribe({
      next: (response: string) => {
        // Some backends return plain text. Normalize response and decide navigation based on the message.
        console.log('Login response:', response);
        this.isSubmitting = false;
        const normalized = response?.toString().trim().toLowerCase();
        if (normalized === 'login successful.' || normalized === 'login successful' || normalized.includes('success')) {
          this.router.navigateByUrl('/dashboard').then(nav => {
            if (!nav) console.warn('Navigation to /dashboard returned false');
          }).catch(navErr => {
            console.error('Navigation error:', navErr);
            this.errorMessage = 'Navigation failed';
          });
        } else {
          // If backend returns a JSON-like string or error message, show friendly message.
          this.errorMessage = 'Login failed: unexpected response from server';
        }
      },
      error: (err) => {
        console.error('Login failed:', err);
        // If server returns 200 with plain text but HttpClient expected JSON, a SyntaxError can be thrown here.
        // Provide helpful feedback to the user and log the entire error for debugging.
        if (err?.status === 0) {
          this.errorMessage = 'Network error: cannot reach authentication service';
        } else if (err?.error instanceof ProgressEvent) {
          this.errorMessage = 'Network error: request was interrupted';
        } else {
          this.errorMessage = 'Invalid email or password';
        }
        this.isSubmitting = false;
      }
    });
  }
}
