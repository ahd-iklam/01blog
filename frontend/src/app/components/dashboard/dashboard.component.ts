import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  token: string | null = null;
  posts: Post[] = [];
  currentUser: User | null = null;
  postForm = { title: '', description: '' };
  formError = '';
  formSuccess = '';
  isSubmitting = false;
  isLoadingPosts = false;
  showPostForm = false;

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
      this.token = this.authService.getToken();
      this.loadCurrentUser();
      this.loadPosts();
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  openPostForm(): void {
    this.formError = '';
    this.formSuccess = '';
    this.showPostForm = true;
  }

  cancelPostForm(): void {
    this.postForm = { title: '', description: '' };
    this.formError = '';
    this.showPostForm = false;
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

  createPost(): void {
    this.formError = '';
    this.formSuccess = '';

    if (!this.postForm.title.trim() || !this.postForm.description.trim()) {
      this.formError = 'Title and description are required';
      return;
    }

    this.isSubmitting = true;
    this.postService.createPost({
      title: this.postForm.title.trim(),
      description: this.postForm.description.trim()
    }).subscribe({
      next: (post) => {
        this.isSubmitting = false;
        this.formSuccess = 'Post created!';
        this.postForm = { title: '', description: '' };
        this.posts = [post, ...this.posts];
        this.showPostForm = false;
      },
      error: (error) => {
        this.isSubmitting = false;
        this.formError = error.error?.message || error.error || 'Failed to create post';
      }
    });
  }

  private loadPosts(): void {
    this.isLoadingPosts = true;
    this.postService.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.isLoadingPosts = false;
      },
      error: () => {
        this.isLoadingPosts = false;
      }
    });
  }
}

