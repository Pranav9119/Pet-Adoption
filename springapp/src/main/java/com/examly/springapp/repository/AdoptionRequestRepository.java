package com.examly.springapp.repository;

import com.examly.springapp.model.AdoptionRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AdoptionRequestRepository extends JpaRepository<AdoptionRequest, Long> {
    List<AdoptionRequest> findByPetIdAndApplicantEmail(Long petId, String applicantEmail);
}
