package com.example.ProductivityTracker.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Productivity Tracker Backend is Running!";
    }

    @GetMapping("/health")
    public String health() {
        return "OK";
    }
}
