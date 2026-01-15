import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData: LoginRequest = {
    email: '',
    password: ''
  };
  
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
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Email and password are required';
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.loginData.email)) {
      this.errorMessage = 'Please enter a valid email address';
      return;
    }

    this.isLoading = true;

    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = 'Login successful! Redirecting...';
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
            this.errorMessage = 'Login failed. Please check your credentials.';
          }
          else {
            this.errorMessage = 'Login failed. Please check your credentials.';
          }
        }
        // Handle HTTP error status codes
        else if (error.status) {
          if (error.status === 401) {
            this.errorMessage = 'Invalid email or password.';
          } else if (error.status === 0) {
            this.errorMessage = 'Unable to connect to server. Please check if the backend is running.';
          } else if (error.status >= 500) {
            this.errorMessage = 'Server error. Please try again later.';
          } else {
            this.errorMessage = error.statusText || 'Login failed. Please check your credentials.';
          }
        }
        // Fallback for unknown errors
        else {
          this.errorMessage = 'Login failed. Please check your credentials.';
        }
      }
    });
  }
}

