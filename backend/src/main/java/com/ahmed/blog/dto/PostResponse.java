package com.ahmed.blog.dto;

import java.time.LocalDateTime;

public class PostResponse {
    private Long id;
    private String title;
    private String description;
    private String creatorEmail;
    private String creatorUsername;
    private LocalDateTime createdAt;
    private long likeCount;      // Add this
    private long dislikeCount;   // Add this
    private String userReaction; // Add this: "like", "dislike", or null
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public String getCreatorEmail() {
        return creatorEmail;
    }
    
    public void setCreatorEmail(String creatorEmail) {
        this.creatorEmail = creatorEmail;
    }
    
    public String getCreatorUsername() {
        return creatorUsername;
    }
    
    public void setCreatorUsername(String creatorUsername) {
        this.creatorUsername = creatorUsername;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    // Add these new getters and setters
    public long getLikeCount() {
        return likeCount;
    }
    
    public void setLikeCount(long likeCount) {
        this.likeCount = likeCount;
    }
    
    public long getDislikeCount() {
        return dislikeCount;
    }
    
    public void setDislikeCount(long dislikeCount) {
        this.dislikeCount = dislikeCount;
    }
    
    public String getUserReaction() {
        return userReaction;
    }
    
    public void setUserReaction(String userReaction) {
        this.userReaction = userReaction;
    }
}