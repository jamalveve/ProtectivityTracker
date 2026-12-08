package com.example.ProductivityTracker.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.ProductivityTracker.Entity.Document;

public interface DocumentRepository
        extends JpaRepository<Document, Long> {

    @Query("""
                SELECT d.id AS id,
                       d.name AS name,
                       d.type AS type,
                       d.contentType AS contentType,
                       d.createdAt AS createdAt
                FROM Document d
                ORDER BY d.createdAt DESC
            """)
    List<DocumentSummary> findAllSummaries();
}
