package com.ahmed.blog.service;

import com.ahmed.blog.dto.PostRequest;
import com.ahmed.blog.dto.PostResponse;
import com.ahmed.blog.entity.Post;
import com.ahmed.blog.entity.User;
import com.ahmed.blog.repository.PostLikeRepository;
import com.ahmed.blog.repository.PostRepository;
import com.ahmed.blog.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PostService {
    
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final PostLikeRepository postLikeRepository;
    
    public PostService(PostRepository postRepository, 
                       UserRepository userRepository,
                       PostLikeRepository postLikeRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.postLikeRepository = postLikeRepository;
    }
    
    @Transactional
    public PostResponse createPost(String userEmail, PostRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Post post = new Post();
        post.setTitle(request.getTitle());
        post.setDescription(request.getDescription());
        post.setCreator(user);
        post.setCreatorEmail(user.getEmail());
        post.setCreatorUsername(user.getUsername());
        
        Post saved = postRepository.save(post);
        return mapToResponse(saved);
    }
    
    @Transactional(readOnly = true)
    public List<PostResponse> getAllPostsWithReaction(String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElse(null);
        
        return postRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(post -> {
                    PostResponse response = mapToResponse(post);
                    if (user != null) {
                        String reaction = postLikeRepository.findByPostIdAndUserId(post.getId(), user.getId())
                                .map(like -> like.isLike() ? "like" : "dislike")
                                .orElse(null);
                        response.setUserReaction(reaction);
                    }
                    return response;
                })
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<PostResponse> getPostsByUsername(String username, String currentUserEmail) {
        User currentUser = userRepository.findByEmail(currentUserEmail).orElse(null);
        
        return postRepository.findAllByCreatorUsernameOrderByCreatedAtDesc(username)
                .stream()
                .map(post -> {
                    PostResponse response = mapToResponse(post);
                    if (currentUser != null) {
                        String reaction = postLikeRepository.findByPostIdAndUserId(post.getId(), currentUser.getId())
                                .map(like -> like.isLike() ? "like" : "dislike")
                                .orElse(null);
                        response.setUserReaction(reaction);
                    }
                    return response;
                })
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<PostResponse> getPostsByUserId(Long userId, String currentUserEmail) {
        User currentUser = userRepository.findByEmail(currentUserEmail).orElse(null);
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return postRepository.findAllByCreatorEmailOrderByCreatedAtDesc(targetUser.getEmail())
                .stream()
                .map(post -> {
                    PostResponse response = mapToResponse(post);
                    if (currentUser != null) {
                        String reaction = postLikeRepository.findByPostIdAndUserId(post.getId(), currentUser.getId())
                                .map(like -> like.isLike() ? "like" : "dislike")
                                .orElse(null);
                        response.setUserReaction(reaction);
                    }
                    return response;
                })
                .collect(Collectors.toList());
    }
    
    private PostResponse mapToResponse(Post post) {
        PostResponse response = new PostResponse();
        response.setId(post.getId());
        response.setTitle(post.getTitle());
        response.setDescription(post.getDescription());
        response.setCreatorEmail(post.getCreatorEmail());
        response.setCreatorUsername(post.getCreatorUsername());
        response.setCreatedAt(post.getCreatedAt());
        
        // Add like/dislike counts
        response.setLikeCount(postLikeRepository.countByPostIdAndIsLike(post.getId(), true));
        response.setDislikeCount(postLikeRepository.countByPostIdAndIsLike(post.getId(), false));
        
        return response;
    }
}
