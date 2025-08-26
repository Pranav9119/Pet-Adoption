package com.examly.springapp.service;

import com.examly.springapp.dto.AdoptionRequestDTO;
import com.examly.springapp.model.AdoptionRequest;
import com.examly.springapp.model.Pet;
import com.examly.springapp.repository.AdoptionRequestRepository;
import com.examly.springapp.repository.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AdoptionRequestService {
    private static final Logger logger = LoggerFactory.getLogger(AdoptionRequestService.class);
    
    @Autowired
    private AdoptionRequestRepository adoptionRequestRepository;

    @Autowired
    private PetRepository petRepository;

    public AdoptionRequest createAdoptionRequest(AdoptionRequest request) {
        Pet pet = petRepository.findById(request.getPetId())
            .orElseThrow(() -> new IllegalArgumentException("Pet is not available for adoption"));

        if (!"Available".equalsIgnoreCase(pet.getAdoptionStatus())) {
            throw new IllegalArgumentException("Pet is not available for adoption");
        }

        request.setStatus("Pending");
        request.setSubmissionDate(LocalDateTime.now());

        return adoptionRequestRepository.save(request);
    }

    public AdoptionRequest createAdoptionRequestFromDTO(AdoptionRequestDTO dto) {
        logger.info("Creating adoption request for pet ID: {}", dto.getPetId());
        
        // Validate input data
        if (dto.getPetId() == null) {
            throw new IllegalArgumentException("Pet ID is required");
        }
        if (dto.getName() == null || dto.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Applicant name is required");
        }
        if (dto.getEmail() == null || dto.getEmail().trim().isEmpty()) {
            throw new IllegalArgumentException("Email is required");
        }
        
        // Check if pet exists
        Pet pet = petRepository.findById(dto.getPetId())
            .orElseThrow(() -> new IllegalArgumentException("Pet with ID " + dto.getPetId() + " not found"));

        // Check if pet is available for adoption
        if (!"Available".equalsIgnoreCase(pet.getAdoptionStatus())) {
            logger.warn("Pet {} is not available for adoption. Status: {}", dto.getPetId(), pet.getAdoptionStatus());
            throw new IllegalArgumentException("Pet '" + pet.getName() + "' is not available for adoption. Current status: " + pet.getAdoptionStatus());
        }

        // Check if there's already a pending request for this pet from the same email
        List<AdoptionRequest> existingRequests = adoptionRequestRepository.findByPetIdAndApplicantEmail(dto.getPetId(), dto.getEmail());
        if (!existingRequests.isEmpty()) {
            logger.warn("Duplicate adoption request from {} for pet {}", dto.getEmail(), dto.getPetId());
            throw new IllegalArgumentException("You have already submitted an adoption request for this pet");
        }

        // Create and save the adoption request
        AdoptionRequest request = new AdoptionRequest();
        request.setPetId(dto.getPetId());
        request.setApplicantName(dto.getName().trim());
        request.setApplicantEmail(dto.getEmail().trim());
        request.setApplicantPhone(dto.getPhone() != null ? dto.getPhone().trim() : null);
        request.setMessage(dto.getMessage() != null ? dto.getMessage().trim() : null);
        request.setStatus("Pending");
        request.setSubmissionDate(LocalDateTime.now());

        logger.info("Saving adoption request for {} (email: {}) for pet: {}", dto.getName(), dto.getEmail(), pet.getName());
        AdoptionRequest saved = adoptionRequestRepository.save(request);
        logger.info("Adoption request saved with ID: {}", saved.getId());
        
        return saved;
    }

    public List<AdoptionRequest> getAllAdoptionRequests() {
        return adoptionRequestRepository.findAll();
    }
}
