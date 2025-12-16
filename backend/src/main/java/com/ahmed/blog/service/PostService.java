package com.ahmed.blog.service;

import com.ahmed.blog.dto.PostRequest;
import com.ahmed.blog.dto.PostResponse;
import com.ahmed.blog.entity.Post;
import com.ahmed.blog.entity.User;
import com.ahmed.blog.repository.PostRepository;
import com.ahmed.blog.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostService(PostRepository postRepository, UserRepository userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public PostResponse createPost(String userEmail, PostRequest request) {
        validateRequest(request);

        User creator = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));

        Post post = new Post();
        post.setTitle(request.getTitle().trim());
        post.setDescription(request.getDescription().trim());
        post.setCreator(creator);
        post.setCreatorEmail(creator.getEmail());
        post.setCreatorUsername(creator.getUsername());

        Post saved = postRepository.save(post);
        return mapToResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<PostResponse> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<PostResponse> getPostsForUser(String email) {
        return postRepository.findAllByCreatorEmailOrderByCreatedAtDesc(email)
                .stream()
                .map(this::mapToResponse)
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
        return response;
    }

    private void validateRequest(PostRequest request) {
        if (request == null
                || !StringUtils.hasText(request.getTitle())
                || !StringUtils.hasText(request.getDescription())) {
            throw new IllegalArgumentException("Title and description are required");
        }
    }
}

