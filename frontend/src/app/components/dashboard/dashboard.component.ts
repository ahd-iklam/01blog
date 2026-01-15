import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  allUsers: User[] = [];
  currentUser: User | null = null;
  isLoadingUsers = false;
  
  // Expandable state for users
  expandedUsers: { [userId: number]: boolean } = {};
  
  // Posts by user ID
  userPosts: { [userId: number]: Post[] } = {};
  isLoadingPosts: { [userId: number]: boolean } = {};

  constructor(
    private authService: AuthService,
    private postService: PostService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
    } else {
      this.loadCurrentUser();
      this.loadAllUsers();
    }
  }

  private loadCurrentUser(): void {
    this.userService.getCurrentUser().subscribe({
      next: (user) => {
        this.currentUser = user;
      },
      error: () => {
        // optional: handle error (e.g. redirect to login)
      }
    });
  }

  private loadAllUsers(): void {
    this.isLoadingUsers = true;
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.allUsers = users;
        this.isLoadingUsers = false;
      },
      error: () => {
        this.isLoadingUsers = false;
      }
    });
  }

  toggleUserPosts(userId: number): void {
    if (this.expandedUsers[userId]) {
      // Collapse
      this.expandedUsers[userId] = false;
    } else {
      // Expand and load posts if not already loaded
      this.expandedUsers[userId] = true;
      if (!this.userPosts[userId]) {
        this.loadUserPosts(userId);
      }
    }
  }

  private loadUserPosts(userId: number): void {
    this.isLoadingPosts[userId] = true;
    this.postService.getPostsByUserId(userId).subscribe({
      next: (posts) => {
        this.userPosts[userId] = posts;
        this.isLoadingPosts[userId] = false;
      },
      error: () => {
        this.isLoadingPosts[userId] = false;
      }
    });
  }
}
