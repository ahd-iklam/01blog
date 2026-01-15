import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    if (this.isLoggedIn()) {
      this.loadCurrentUser();
    }
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // Load current user to get username for profile link
  private loadCurrentUser(): void {
    this.userService.getCurrentUser().subscribe({
      next: (user) => {
        this.currentUser = user;
      },
      error: () => {
        // Handle error silently
      }
    });
  }

  // Get profile route for current user
  getProfileRoute(): string {
    if (this.currentUser?.username) {
      return `/profile/${this.currentUser.username}`;
    }
    return '/';
  }

  // Handle logout
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}