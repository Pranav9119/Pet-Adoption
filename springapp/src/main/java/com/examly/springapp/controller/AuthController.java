package com.examly.springapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> userData) {
        // TODO: Implement actual user registration logic
        // For now, return a success response
        Map<String, String> response = new HashMap<>();
        response.put("message", "User registered successfully");
        response.put("status", "success");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, Object> credentials) {
        // TODO: Implement actual user authentication logic
        // For now, return a success response
        Map<String, String> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("status", "success");
        response.put("token", "dummy-token-" + System.currentTimeMillis());
        return ResponseEntity.ok(response);
    }
}
