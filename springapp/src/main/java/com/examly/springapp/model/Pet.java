package com.examly.springapp.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Pet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Species is required")
    private String species;

    @NotBlank(message = "Breed is required")
    private String breed;

    @Min(value = 0, message = "Age cannot be negative")
    private int age;

    @NotBlank(message = "Description is required")
    private String description;

    private String imageUrl;

    @Pattern(regexp = "Available|Pending|Adopted", message = "Invalid adoption status")
    private String adoptionStatus;
}
