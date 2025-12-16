package com.ahmed.blog.controller;

import com.ahmed.blog.dto.PostRequest;
import com.ahmed.blog.dto.PostResponse;
import com.ahmed.blog.service.PostService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @PostMapping
    public ResponseEntity<PostResponse> createPost(Authentication authentication,
                                                   @RequestBody PostRequest request) {
        String email = authentication.getName();
        return ResponseEntity.ok(postService.createPost(email, request));
    }

    @GetMapping
    public ResponseEntity<List<PostResponse>> getMyPosts(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(postService.getPostsForUser(email));
    }
}

