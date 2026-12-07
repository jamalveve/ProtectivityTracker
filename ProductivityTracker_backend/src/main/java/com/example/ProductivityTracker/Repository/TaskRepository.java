
package com.example.ProductivityTracker.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ProductivityTracker.Entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

}
