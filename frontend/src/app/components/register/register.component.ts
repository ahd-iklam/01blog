import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/auth.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerData: RegisterRequest = {
    username: '',
    email: '',
    password: ''
  };
  
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';

    // Validation
    if (!this.registerData.username || !this.registerData.email || !this.registerData.password) {
      this.errorMessage = 'All fields are required';
      return;
    }

    if (this.registerData.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (this.registerData.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.registerData.email)) {
      this.errorMessage = 'Please enter a valid email address';
      return;
    }

    this.isLoading = true;

    this.authService.register(this.registerData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = 'Registration successful! Redirecting...';
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.isLoading = false;
        // Handle different error types
        if (error.error) {
          // If error.error is a string, use it directly
          if (typeof error.error === 'string') {
            this.errorMessage = error.error;
          }
          // If error.error is an object with a message property
          else if (error.error.message && typeof error.error.message === 'string') {
            this.errorMessage = error.error.message;
          }
          // If error.error is a ProgressEvent or other non-serializable object
          else if (error.error instanceof ProgressEvent || error.status === 0) {
            this.errorMessage = 'Unable to connect to server. Please check if the backend is running.';
          }
          // Try to stringify if it's an object
          else if (typeof error.error === 'object') {
            this.errorMessage = 'Registration failed. Please try again.';
          }
          else {
            this.errorMessage = 'Registration failed. Please try again.';
          }
        }
        // Handle HTTP error status codes
        else if (error.status) {
          if (error.status === 409) {
            this.errorMessage = 'Email already registered. Please use a different email.';
          } else if (error.status === 0) {
            this.errorMessage = 'Unable to connect to server. Please check if the backend is running.';
          } else if (error.status >= 500) {
            this.errorMessage = 'Server error. Please try again later.';
          } else {
            this.errorMessage = error.statusText || 'Registration failed. Please try again.';
          }
        }
        // Fallback for unknown errors
        else {
          this.errorMessage = 'Registration failed. Please try again.';
        }
      }
    });
  }
}

