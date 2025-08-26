package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public String health() {
        return "Backend is running successfully!";
    }

    @GetMapping("/api")
    public String apiRoot() {
        return "Pet Adoption API is running!";
    }

    @GetMapping("/api/test-adoption")
    public String testAdoption() {
        return "Adoption endpoint is accessible!";
    }
}
