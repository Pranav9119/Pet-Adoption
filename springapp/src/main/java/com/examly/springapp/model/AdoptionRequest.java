package com.examly.springapp.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdoptionRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Pet ID is required")
    private Long petId;

    @NotBlank(message = "Applicant name is required")
    @Size(min = 2, message = "Applicant name is too short")
    private String applicantName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email")
    private String applicantEmail;

    private String applicantPhone; // Made optional

    private String message; // Added message field

    private String status;
    private LocalDateTime submissionDate;
}
