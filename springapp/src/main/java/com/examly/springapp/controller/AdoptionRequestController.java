package com.examly.springapp.controller;

import com.examly.springapp.dto.AdoptionRequestDTO;
import com.examly.springapp.model.AdoptionRequest;
import com.examly.springapp.service.AdoptionRequestService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/adoption-requests")
public class AdoptionRequestController {
    @Autowired
    private AdoptionRequestService adoptionRequestService;

    @PostMapping
    public ResponseEntity<?> createRequest(@Valid @RequestBody AdoptionRequestDTO requestDTO) {
        try {
            AdoptionRequest saved = adoptionRequestService.createAdoptionRequestFromDTO(requestDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("message", "An error occurred while processing your request"));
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
