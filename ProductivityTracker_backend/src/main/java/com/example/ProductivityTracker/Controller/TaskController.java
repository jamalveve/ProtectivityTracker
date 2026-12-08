
package com.example.ProductivityTracker.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.example.ProductivityTracker.Entity.Task;
import com.example.ProductivityTracker.Repository.TaskRepository;;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://protectivity-tracker.vercel.app",
        "https://protectivity-tracker-git-main-jamalveves-projects.vercel.app",
        "https://protectivity-tracker-kzkdz7w7e-jamalveves-projects.vercel.app",
        "https://protectivity-tracker-4as2uy9g0-jamalveves-projects.vercel.app"
}, allowedHeaders = "*", methods = {
        org.springframework.web.bind.annotation.RequestMethod.GET,
        org.springframework.web.bind.annotation.RequestMethod.POST,
        org.springframework.web.bind.annotation.RequestMethod.DELETE,
        org.springframework.web.bind.annotation.RequestMethod.PATCH,
        org.springframework.web.bind.annotation.RequestMethod.OPTIONS
})
public class TaskController {

    private final TaskRepository taskRepository;

    public TaskController(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // Get all tasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // Create a new task
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return taskRepository.save(task);
    }

    // Delete a task
    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id) {
        taskRepository.deleteById(id);
    }

    // Update task completion status
    @PatchMapping("/{id}/completion")
    public Task updateTaskCompletion(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> request) {

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Task not found"));

        Boolean done = request.get("done");

        if (done == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Completion status is required");
        }

        task.setDone(done);

        return taskRepository.save(task);
    }
}
