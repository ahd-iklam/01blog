package com.ahmed.blog.controller;

import com.ahmed.blog.dto.CommentRequest;
import com.ahmed.blog.dto.CommentResponse;
import com.ahmed.blog.service.CommentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts/{postId}/comments")
public class CommentController {
    
    private final CommentService commentService;
    
    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }
    
    @PostMapping
    public ResponseEntity<CommentResponse> createComment(
            @PathVariable Long postId,
            Authentication authentication,
            @RequestBody CommentRequest request) {
        String email = authentication.getName();
        return ResponseEntity.ok(commentService.createComment(postId, email, request));
    }
    
    @GetMapping
    public ResponseEntity<List<CommentResponse>> getComments(@PathVariable Long postId) {
        return ResponseEntity.ok(commentService.getCommentsForPost(postId));
    }
}