package com.architecture.userservice.services;

import com.architecture.userservice.DTOs.CreateEtudiantRequest;
import com.architecture.userservice.DTOs.EtudiantDTO;
import com.architecture.userservice.entities.Etudiant;
import com.architecture.userservice.entities.EtudiantStatus;
import com.architecture.userservice.repositories.EtudiantRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class EtudiantService {
    private final EtudiantRepository etudiantRepository;
    private final CertificateService certificateService;

    public EtudiantDTO createEtudiant(CreateEtudiantRequest request) {
        // Vérifier si l'email existe déjà
        if (etudiantRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        Etudiant etudiant = Etudiant.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(request.getPassword()) // À encoder avec BCrypt
                .phone(request.getPhone())
                .status(EtudiantStatus.ACTIVE)
                .registrationDate(new Date())
                .build();

            Etudiant saved = etudiantRepository.save(etudiant);
        return mapToDTO(saved);
    }

    public EtudiantDTO getEtudiantById(Long id) {
        Etudiant etudiant = etudiantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return mapToDTO(etudiant);
    }

    public EtudiantDTO getEtudiantByEmail(String email) {
        Etudiant etudiant = etudiantRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return mapToDTO(etudiant);
    }

    public List<EtudiantDTO> getAllEtudiants() {
        return etudiantRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<EtudiantDTO> getEtudiantByStatus(EtudiantStatus status) {
        return etudiantRepository.findByStatus(status).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<EtudiantDTO> searchEtudiants(String keyword) {
        return etudiantRepository
                .findByFirstNameContainingOrLastNameContaining(keyword, keyword)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public EtudiantDTO updateEtudiant(Long id, CreateEtudiantRequest request) {
        Etudiant etudiant = etudiantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        etudiant.setFirstName(request.getFirstName());
        etudiant.setLastName(request.getLastName());
        etudiant.setEmail(request.getEmail());
        etudiant.setPhone(request.getPhone());

        Etudiant updated = etudiantRepository.save(etudiant);
        return mapToDTO(updated);
    }

    public void deleteEtudiant(Long id) {
        if (!etudiantRepository.existsById(id)) {
            throw new RuntimeException("Student not found");
        }
        etudiantRepository.deleteById(id);
    }

    public EtudiantDTO updateEtudiantStatus(Long id, EtudiantStatus status) {
        Etudiant etudiant = etudiantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        etudiant.setStatus(status);
        Etudiant updated = etudiantRepository.save(etudiant);
        return mapToDTO(updated);
    }

    private EtudiantDTO mapToDTO(Etudiant etudiant) {
        return EtudiantDTO.builder()
                .id(etudiant.getId())
                .firstName(etudiant.getFirstName())
                .lastName(etudiant.getLastName())
                .email(etudiant.getEmail())
                .phone(etudiant.getPhone())
                .status(etudiant.getStatus().name())
                .registrationDate(etudiant.getRegistrationDate())
                .build();
    }

    public byte[] generateCertificate(EtudiantDTO student, String courseTitle, Double note) {
        Etudiant etudiant = etudiantRepository.findById(student.getId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return certificateService.generateCertificate(etudiant, courseTitle, note);
    }
}