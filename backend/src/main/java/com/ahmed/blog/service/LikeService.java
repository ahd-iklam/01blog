package com.ahmed.blog.service;

import com.ahmed.blog.entity.Post;
import com.ahmed.blog.entity.PostLike;
import com.ahmed.blog.entity.User;
import com.ahmed.blog.repository.PostLikeRepository;
import com.ahmed.blog.repository.PostRepository;
import com.ahmed.blog.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LikeService {
    
    private final PostLikeRepository postLikeRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    
    public LikeService(PostLikeRepository postLikeRepository,
                      PostRepository postRepository,
                      UserRepository userRepository) {
        this.postLikeRepository = postLikeRepository;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }
    
    @Transactional
    public void toggleLike(Long postId, String userEmail, boolean isLike) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check if user already liked/disliked this post
        postLikeRepository.findByPostIdAndUserId(postId, user.getId())
                .ifPresentOrElse(
                    existingLike -> {
                        // If clicking same reaction, remove it (toggle off)
                        if (existingLike.isLike() == isLike) {
                            postLikeRepository.delete(existingLike);
                        } else {
                            // If clicking different reaction, update it
                            existingLike.setLike(isLike);
                            postLikeRepository.save(existingLike);
                        }
                    },
                    () -> {
                        // No existing reaction, create new one
                        PostLike newLike = new PostLike();
                        newLike.setPost(post);
                        newLike.setUser(user);
                        newLike.setLike(isLike);
                        postLikeRepository.save(newLike);
                    }
                );
    }
    
    @Transactional(readOnly = true)
    public long getLikeCount(Long postId) {
        return postLikeRepository.countByPostIdAndIsLike(postId, true);
    }
    
    @Transactional(readOnly = true)
    public long getDislikeCount(Long postId) {
        return postLikeRepository.countByPostIdAndIsLike(postId, false);
    }
    
    @Transactional(readOnly = true)
    public String getUserReaction(Long postId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElse(null);
        
        if (user == null) {
            return null;
        }
        
        return postLikeRepository.findByPostIdAndUserId(postId, user.getId())
                .map(like -> like.isLike() ? "like" : "dislike")
                .orElse(null);
    }
}