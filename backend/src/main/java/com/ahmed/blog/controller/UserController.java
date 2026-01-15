package com.ahmed.blog.controller;

import com.ahmed.blog.dto.UserListResponse;
import com.ahmed.blog.dto.UserMeResponse;
import com.ahmed.blog.entity.User;
import com.ahmed.blog.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<UserMeResponse> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserMeResponse response = new UserMeResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setEmail(user.getEmail());
        response.setImageUrl(null);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<List<UserListResponse>> getAllUsers() {
        List<User> users = userRepository.findAll();
        List<UserListResponse> response = users.stream()
                .map(user -> {
                    UserListResponse userResponse = new UserListResponse();
                    userResponse.setId(user.getId());
                    userResponse.setUsername(user.getUsername());
                    userResponse.setEmail(user.getEmail());
                    userResponse.setRole(user.getRole());
                    return userResponse;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    // Get user profile by username - accessible to all authenticated users
    @GetMapping("/username/{username}")
    public ResponseEntity<UserMeResponse> getUserByUsername(@PathVariable String username) {
        // Find user by username from repository
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, 
                        "User not found with username: " + username
                ));

        // Create response DTO with user information
        UserMeResponse response = new UserMeResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setEmail(user.getEmail());
        response.setImageUrl(null); // Image URL can be set later if needed

        return ResponseEntity.ok(response);
    }
}