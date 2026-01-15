import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';
import { Comment } from '../../models/comment.model';  // Add this

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // Add RouterLink for clickable usernames
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  posts: Post[] = [];
  isLoadingPosts = false;
  
  // Post creation state
  postForm = { title: '', description: '' };
  formError = '';
  formSuccess = '';
  isSubmitting = false;
  showPostForm = false;
  
  // Modal state
  selectedPost: Post | null = null;
  
  // Comments state
  comments: { [postId: number]: Comment[] } = {};  // Store comments by post ID
  commentForms: { [postId: number]: string } = {};  // Store comment input by post ID
  isLoadingComments: { [postId: number]: boolean } = {};  // Track loading state
  isSubmittingComment: { [postId: number]: boolean } = {};  // Track submission state

  constructor(
    private authService: AuthService,
    private postService: PostService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
    } else {
      this.loadPosts();
    }
  }

  // Post creation methods
  openPostForm(): void {
    this.formError = '';
    this.formSuccess = '';
    this.showPostForm = true;
  }

  cancelPostForm(): void {
    this.postForm = { title: '', description: '' };
    this.formError = '';
    this.formSuccess = '';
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
        this.formSuccess = 'Post created successfully!';
        this.postForm = { title: '', description: '' };
        this.posts = [post, ...this.posts];
        this.showPostForm = false;
        // Clear success message after 3 seconds
        setTimeout(() => {
          this.formSuccess = '';
        }, 3000);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.formError = error.error?.message || error.error || 'Failed to create post';
      }
    });
  }

  // Modal methods
  openPostModal(post: Post): void {
    this.selectedPost = post;
    // Load comments when modal opens
    if (!this.comments[post.id!]) {
      this.loadComments(post.id!);
    }
  }

  closePostModal(): void {
    this.selectedPost = null;
  }

  loadComments(postId: number): void {
    this.isLoadingComments[postId] = true;
    this.postService.getComments(postId).subscribe({
      next: (comments) => {
        this.comments[postId] = comments;
        this.isLoadingComments[postId] = false;
      },
      error: () => {
        this.isLoadingComments[postId] = false;
      }
    });
  }

  submitComment(postId: number): void {
    const content = this.commentForms[postId]?.trim();
    if (!content) {
      return;
    }

    this.isSubmittingComment[postId] = true;
    this.postService.createComment(postId, content).subscribe({
      next: (comment) => {
        if (!this.comments[postId]) {
          this.comments[postId] = [];
        }
        this.comments[postId].push(comment);
        this.commentForms[postId] = '';
        this.isSubmittingComment[postId] = false;
      },
      error: () => {
        this.isSubmittingComment[postId] = false;
      }
    });
  }

  likePost(post: Post): void {
    if (!post.id) return;
    
    const wasLiked = post.userReaction === 'like';
    const wasDisliked = post.userReaction === 'dislike';
    
    this.postService.likePost(post.id).subscribe({
      next: () => {
        // Update UI optimistically
        if (wasLiked) {
          // User unliked
          post.userReaction = null;
          post.likeCount = (post.likeCount || 0) - 1;
        } else {
          // User liked (or changed from dislike)
          post.userReaction = 'like';
          post.likeCount = (post.likeCount || 0) + (wasDisliked ? 2 : 1);
          if (wasDisliked) {
            post.dislikeCount = (post.dislikeCount || 0) - 1;
          }
        }
        // Update selectedPost if it's the same post
        if (this.selectedPost?.id === post.id) {
          this.selectedPost = { ...post };
        }
      },
      error: () => {
        // Reload posts on error
        this.loadPosts();
      }
    });
  }

  dislikePost(post: Post): void {
    if (!post.id) return;
    
    const wasLiked = post.userReaction === 'like';
    const wasDisliked = post.userReaction === 'dislike';
    
    this.postService.dislikePost(post.id).subscribe({
      next: () => {
        // Update UI optimistically
        if (wasDisliked) {
          // User undisliked
          post.userReaction = null;
          post.dislikeCount = (post.dislikeCount || 0) - 1;
        } else {
          // User disliked (or changed from like)
          post.userReaction = 'dislike';
          post.dislikeCount = (post.dislikeCount || 0) + (wasLiked ? 2 : 1);
          if (wasLiked) {
            post.likeCount = (post.likeCount || 0) - 1;
          }
        }
        // Update selectedPost if it's the same post
        if (this.selectedPost?.id === post.id) {
          this.selectedPost = { ...post };
        }
      },
      error: () => {
        // Reload posts on error
        this.loadPosts();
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