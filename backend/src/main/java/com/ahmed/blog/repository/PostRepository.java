package com.ahmed.blog.repository;

import com.ahmed.blog.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {
    List<Post> findAllByOrderByCreatedAtDesc();

    List<Post> findAllByCreatorEmailOrderByCreatedAtDesc(String creatorEmail);
    
    List<Post> findAllByCreatorUsernameOrderByCreatedAtDesc(String username);
}

