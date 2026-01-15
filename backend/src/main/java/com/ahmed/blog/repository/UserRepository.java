package com.ahmed.blog.repository;

import com.ahmed.blog.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // Find user by email (used for authentication)
    Optional<User> findByEmail(String email);
    
    // Find user by username (used for profile lookup)
    Optional<User> findByUsername(String username);
}
