package com.examly.springapp.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdoptionRequestDTO {
    @NotNull(message = "Pet ID is required")
    private Long petId;

    @NotBlank(message = "Name is required")
    @Size(min = 2, message = "Name is too short")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email")
    private String email;

    private String phone;

    private String message;
}