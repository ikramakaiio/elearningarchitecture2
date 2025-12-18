package com.architecture.inscriptionservice.services;

import com.architecture.inscriptionservice.DTOs.InscriptionDTO;
import com.architecture.inscriptionservice.entities.Inscription;
import com.architecture.inscriptionservice.entities.StatutInscription;
import com.architecture.inscriptionservice.feign.CoursClient;
import com.architecture.inscriptionservice.feign.EtudiantClient;
import com.architecture.inscriptionservice.repositories.InscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InscriptionService {

    private final InscriptionRepository inscriptionRepository;
    private final CoursClient coursClient;
    private final EtudiantClient etudiantClient;

    @Transactional
    public InscriptionDTO inscrire(InscriptionDTO inscriptionDTO) {
        // Vérifier si l'étudiant existe
        try {
            etudiantClient.getEtudiantById(inscriptionDTO.getEtudiantId());
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Étudiant non trouvé");
        }

        // Vérifier si le cours existe
        try {
            coursClient.getCoursById(inscriptionDTO.getCoursId());
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Cours non trouvé");
        }

        // Vérifier si déjà inscrit
        if (inscriptionRepository.findByEtudiantIdAndCoursId(
                inscriptionDTO.getEtudiantId(),
                inscriptionDTO.getCoursId()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "L'étudiant est déjà inscrit à ce cours");
        }

        Inscription inscription = new Inscription();
        inscription.setEtudiantId(inscriptionDTO.getEtudiantId());
        inscription.setCoursId(inscriptionDTO.getCoursId());
        inscription.setDateInscription(LocalDateTime.now());
        inscription.setStatut(StatutInscription.ACTIVE);
        inscription.setProgression(0.0);

        // Force l'enregistrement immédiat en base
        Inscription saved = inscriptionRepository.saveAndFlush(inscription);

        return convertToDTO(saved);
    }

    public List<InscriptionDTO> getAllInscriptions() {
        return inscriptionRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<InscriptionDTO> getInscriptionsByEtudiant(Long etudiantId) {
        return inscriptionRepository.findByEtudiantId(etudiantId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<InscriptionDTO> getInscriptionsByCours(Long coursId) {
        return inscriptionRepository.findByCoursId(coursId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public InscriptionDTO getInscription(Long id) {
        return inscriptionRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Inscription non trouvée"));
    }

    @Transactional
    public InscriptionDTO updateProgression(Long id, Double progression) {
        Inscription inscription = inscriptionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Inscription non trouvée"));

        inscription.setProgression(progression);

        if (progression >= 100.0) {
            inscription.setStatut(StatutInscription.TERMINEE);
            inscription.setDateCompletionCours(LocalDateTime.now());
        }

        return convertToDTO(inscriptionRepository.save(inscription));
    }

    @Transactional
    public InscriptionDTO attribuerNote(Long id, Double note) {
        Inscription inscription = inscriptionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Inscription non trouvée"));

        inscription.setNote(note);
        return convertToDTO(inscriptionRepository.save(inscription));
    }

    @Transactional
    public void annulerInscription(Long id) {
        Inscription inscription = inscriptionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Inscription non trouvée"));

        inscription.setStatut(StatutInscription.ABANDONNEE);
        inscriptionRepository.save(inscription);
    }

    public Long getNombreInscrits(Long coursId) {
        return inscriptionRepository.countByCoursId(coursId);
    }

    private InscriptionDTO convertToDTO(Inscription inscription) {
        InscriptionDTO dto = new InscriptionDTO();
        dto.setId(inscription.getId());
        dto.setEtudiantId(inscription.getEtudiantId());
        dto.setCoursId(inscription.getCoursId());
        dto.setDateInscription(inscription.getDateInscription());
        dto.setStatut(inscription.getStatut());
        dto.setProgression(inscription.getProgression());
        dto.setDateCompletionCours(inscription.getDateCompletionCours());
        dto.setNote(inscription.getNote());
        return dto;
    }
}