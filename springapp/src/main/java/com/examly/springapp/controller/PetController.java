package com.examly.springapp.controller;

import com.examly.springapp.model.Pet;
import com.examly.springapp.service.PetService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/pets")
@CrossOrigin(origins="https://8081-dfcafdaebfcbabaababdcfeacbcbebdc.premiumproject.examly.io/")
public class PetController {

    @Autowired
    private PetService petService;

    @GetMapping
    public List<Pet> getAllPets() {
        return petService.getAllPets();
    }

   @GetMapping("/{id}")
public ResponseEntity<?> getPetById(@PathVariable Long id) {
    Optional<Pet> petOpt = petService.getPetById(id);

    if (petOpt.isPresent()) {
        return ResponseEntity.ok(petOpt.get());
    } else {
        Map<String, String> body = new HashMap<>();
        body.put("message", "Pet with ID " + id + " not found");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }
}


    @PostMapping
    public ResponseEntity<?> createPet(@Valid @RequestBody Pet pet) {
        Pet createdPet = petService.createPet(pet);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdPet);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidation(MethodArgumentNotValidException ex) {
        List<String> errors = ex.getBindingResult().getFieldErrors()
                .stream()
                .map(e -> e.getField() + ": " + e.getDefaultMessage())
                .collect(Collectors.toList());

        Map<String, Object> errorBody = new HashMap<>();
        errorBody.put("message", "Validation failed");
        errorBody.put("errors", errors);

        return ResponseEntity.badRequest().body(errorBody);
    }
}
