package com.examly.springapp.controller;

import com.examly.springapp.model.AdoptionRequest;
import com.examly.springapp.service.AdoptionRequestService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin(origins="https://8081-dfcafdaebfcbabaababdcfeacbcbebdc.premiumproject.examly.io/")
@RestController
@RequestMapping("/api/adoption-requests")
public class AdoptionRequestController {
    @Autowired
    private AdoptionRequestService adoptionRequestService;

    @PostMapping
    public ResponseEntity<?> createRequest(@Valid @RequestBody AdoptionRequest request) {
        try {
            AdoptionRequest saved = adoptionRequestService.createAdoptionRequest(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping
    public List<AdoptionRequest> getAllRequests() {
        return adoptionRequestService.getAllAdoptionRequests();
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidation(MethodArgumentNotValidException ex) {
        List<String> errors = ex.getBindingResult().getFieldErrors()
                .stream().map(e -> e.getField() + ": " + e.getDefaultMessage()).toList();
        return ResponseEntity.badRequest().body(Map.of("message", "Validation failed", "errors", errors));
    }
}
