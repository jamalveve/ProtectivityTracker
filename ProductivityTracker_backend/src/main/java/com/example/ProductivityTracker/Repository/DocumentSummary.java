package com.example.ProductivityTracker.Repository;

import java.time.LocalDateTime;

public interface DocumentSummary {
    Long getId();

    String getName();

    String getType();

    String getContentType();

    LocalDateTime getCreatedAt();
}
