package com.architecture.coursservice.services;

import com.architecture.coursservice.DTOs.CoursDTO;
import com.architecture.coursservice.entities.Cours;
import com.architecture.coursservice.repositories.CoursRepository;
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
public class CoursService {

    private final CoursRepository coursRepository;

    @Transactional
    public CoursDTO creerCours(CoursDTO coursDTO) {
        Cours cours = new Cours();
        cours.setTitre(coursDTO.getTitre());
        cours.setDescription(coursDTO.getDescription());
        cours.setProfesseurId(coursDTO.getProfesseurId());
        cours.setContenu(coursDTO.getContenu());
        cours.setVideoUrl(coursDTO.getVideoUrl());
        cours.setNiveau(coursDTO.getNiveau());
        cours.setDuree(coursDTO.getDuree());
        cours.setDateCreation(LocalDateTime.now());
        cours.setActif(true);

        // saveAndFlush force l'insertion immédiate en base
        Cours savedCours = coursRepository.saveAndFlush(cours);
        return convertToDTO(savedCours);
    }

    public List<CoursDTO> getAllCours() {
        return coursRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CoursDTO getCoursById(Long id) {
        return coursRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Cours non trouvé"));
    }

    public List<CoursDTO> getCoursByProfesseur(Long professeurId) {
        return coursRepository.findByProfesseurId(professeurId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public CoursDTO updateCours(Long id, CoursDTO coursDTO) {
        Cours cours = coursRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Cours non trouvé"));

        cours.setTitre(coursDTO.getTitre());
        cours.setDescription(coursDTO.getDescription());
        cours.setContenu(coursDTO.getContenu());
        cours.setVideoUrl(coursDTO.getVideoUrl());
        cours.setNiveau(coursDTO.getNiveau());
        cours.setDuree(coursDTO.getDuree());
        cours.setDateModification(LocalDateTime.now());
        cours.setActif(coursDTO.getActif());

        Cours updatedCours = coursRepository.save(cours);
        return convertToDTO(updatedCours);
    }

    @Transactional
    public void deleteCours(Long id) {
        if (!coursRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Cours non trouvé");
        }
        coursRepository.deleteById(id);
    }

    private CoursDTO convertToDTO(Cours cours) {
        CoursDTO dto = new CoursDTO();
        dto.setId(cours.getId());
        dto.setTitre(cours.getTitre());
        dto.setDescription(cours.getDescription());
        dto.setProfesseurId(cours.getProfesseurId());
        dto.setContenu(cours.getContenu());
        dto.setVideoUrl(cours.getVideoUrl());
        dto.setNiveau(cours.getNiveau());
        dto.setDuree(cours.getDuree());
        dto.setActif(cours.getActif());
        return dto;
    }
}