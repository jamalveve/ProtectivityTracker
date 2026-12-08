package com.example.ProductivityTracker.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ProductivityTracker.Entity.Sheet;

public interface SheetRepository extends JpaRepository<Sheet, Long> {
}
