import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  posts: Post[] = [];
  postForm = { title: '', description: '' };
  formError = '';
  formSuccess = '';
  isSubmitting = false;
  isLoadingPosts = false;
  showPostForm = false;

  constructor(
    private authService: AuthService,
    private postService: PostService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Protect home so only logged-in users see it
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
    } else {
      this.loadPosts();
    }
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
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

