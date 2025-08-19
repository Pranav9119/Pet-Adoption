package com.examly.springapp.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
public class AdoptionRequestDTO {

    @NotNull
    private Long petId;

    @NotBlank
    private String applicantName;

    @Email
    private String applicantEmail;

    @NotBlank
    private String applicantPhone;
}