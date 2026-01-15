package com.ahmed.blog.service;

import com.ahmed.blog.dto.CommentRequest;
import com.ahmed.blog.dto.CommentResponse;
import com.ahmed.blog.entity.Comment;
import com.ahmed.blog.entity.Post;
import com.ahmed.blog.entity.User;
import com.ahmed.blog.repository.CommentRepository;
import com.ahmed.blog.repository.PostRepository;
import com.ahmed.blog.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CommentService {
    
    private final CommentRepository commentRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    
    public CommentService(CommentRepository commentRepository,
                         PostRepository postRepository,
                         UserRepository userRepository) {
        this.commentRepository = commentRepository;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }
    
    @Transactional
    public CommentResponse createComment(Long postId, String userEmail, CommentRequest request) {
        validateRequest(request);
        
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Comment comment = new Comment();
        comment.setContent(request.getContent().trim());
        comment.setPost(post);
        comment.setUser(user);
        comment.setUserEmail(user.getEmail());
        comment.setUsername(user.getUsername());
        
        Comment saved = commentRepository.save(comment);
        return mapToResponse(saved);
    }
    
    @Transactional(readOnly = true)
    public List<CommentResponse> getCommentsForPost(Long postId) {
        return commentRepository.findByPostIdOrderByCreatedAtAsc(postId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    private CommentResponse mapToResponse(Comment comment) {
        CommentResponse response = new CommentResponse();
        response.setId(comment.getId());
        response.setContent(comment.getContent());
        response.setUsername(comment.getUsername());
        response.setUserEmail(comment.getUserEmail());
        response.setCreatedAt(comment.getCreatedAt());
        return response;
    }
    
    private void validateRequest(CommentRequest request) {
        if (request == null || !StringUtils.hasText(request.getContent())) {
            throw new IllegalArgumentException("Comment content is required");
        }
    }
}