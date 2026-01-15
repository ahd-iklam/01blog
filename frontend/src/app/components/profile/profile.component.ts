import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  // User data to display
  user: User | null = null;
  
  // Loading and error states
  isLoading = true;
  error: string | null = null;
  
  // Username from route parameter
  username: string | null = null;
  
  // Posts
  posts: Post[] = [];
  isLoadingPosts = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private authService: AuthService,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    // Check if user is authenticated
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    // Get username from route parameter
    this.username = this.route.snapshot.paramMap.get('username');
    
    // Load user profile if username is provided
    if (this.username) {
      this.loadUserProfile(this.username);
    } else {
      this.isLoading = false;
      this.error = 'Username is required';
    }
  }

  // Load user profile by username from API
  private loadUserProfile(username: string): void {
    this.isLoading = true;
    this.error = null;

    this.userService.getUserByUsername(username).subscribe({
      next: (user) => {
        // Success: set user data
        this.user = user;
        this.isLoading = false;
        // Load user posts
        this.loadUserPosts(username);
      },
      error: (error) => {
        // Error: handle 404 or other errors
        this.isLoading = false;
        if (error.status === 404) {
          this.error = 'Profile not found';
        } else {
          this.error = 'Failed to load profile. Please try again later.';
        }
      }
    });
  }

  // Load user posts by username
  private loadUserPosts(username: string): void {
    this.isLoadingPosts = true;
    this.postService.getPostsByUsername(username).subscribe({
      next: (posts) => {
        this.posts = posts;
        this.isLoadingPosts = false;
      },
      error: () => {
        this.isLoadingPosts = false;
      }
    });
  }

  // Generate avatar initial (first letter of username)
  getAvatarInitial(): string {
    if (this.user?.username) {
      return this.user.username.charAt(0).toUpperCase();
    }
    return '?';
  }

  // Generate background color for avatar based on username
  getAvatarColor(): string {
    if (!this.user?.username) return '#6c757d';
    
    // Generate a consistent color based on username
    const colors = [
      '#4f8df7', '#436dff', '#28a745', '#ffc107', 
      '#dc3545', '#17a2b8', '#6f42c1', '#e83e8c'
    ];
    const index = this.user.username.charCodeAt(0) % colors.length;
    return colors[index];
  }

  // Navigate back to home page
  goBackHome(): void {
    this.router.navigate(['/']);
  }
}

