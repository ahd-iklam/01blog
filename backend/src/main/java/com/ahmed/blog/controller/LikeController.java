package com.ahmed.blog.controller;

import com.ahmed.blog.service.LikeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts/{postId}/likes")
public class LikeController {
    
    private final LikeService likeService;
    
    public LikeController(LikeService likeService) {
        this.likeService = likeService;
    }
    
    @PostMapping
    public ResponseEntity<Void> toggleLike(
            @PathVariable Long postId,
            @RequestParam boolean isLike,
            Authentication authentication) {
        String email = authentication.getName();
        likeService.toggleLike(postId, email, isLike);
        return ResponseEntity.ok().build();
    }
}