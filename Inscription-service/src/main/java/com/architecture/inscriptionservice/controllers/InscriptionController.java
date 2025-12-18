package com.architecture.inscriptionservice.controllers;

import com.architecture.inscriptionservice.DTOs.InscriptionDTO;
import com.architecture.inscriptionservice.feign.EtudiantClient;
import com.architecture.inscriptionservice.services.InscriptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/inscriptions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class InscriptionController {
    private final InscriptionService inscriptionService;
    private final EtudiantClient etudiantClient;

    // Ajoutez cet endpoint
    @GetMapping("/etudiants/all")
    public ResponseEntity<List<Object>> getAllEtudiants() {
        List<Object> etudiants = etudiantClient.getAllEtudiants();
        return ResponseEntity.ok(etudiants);
    }

    @PostMapping
    public ResponseEntity<InscriptionDTO> inscrire(@Valid @RequestBody InscriptionDTO inscriptionDTO) {
        InscriptionDTO created = inscriptionService.inscrire(inscriptionDTO);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<InscriptionDTO>> getAllInscriptions() {
        List<InscriptionDTO> inscriptions = inscriptionService.getAllInscriptions();
        return ResponseEntity.ok(inscriptions);
    }

    @GetMapping("/etudiant/{etudiantId}")
    public ResponseEntity<List<InscriptionDTO>> getInscriptionsByEtudiant(@PathVariable Long etudiantId) {
        List<InscriptionDTO> inscriptions = inscriptionService.getInscriptionsByEtudiant(etudiantId);
        return ResponseEntity.ok(inscriptions);
    }

    @GetMapping("/cours/{coursId}")
    public ResponseEntity<List<InscriptionDTO>> getInscriptionsByCours(@PathVariable Long coursId) {
        List<InscriptionDTO> inscriptions = inscriptionService.getInscriptionsByCours(coursId);
        return ResponseEntity.ok(inscriptions);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InscriptionDTO> getInscription(@PathVariable Long id) {
        InscriptionDTO inscription = inscriptionService.getInscription(id);
        return ResponseEntity.ok(inscription);
    }

    @PutMapping("/{id}/progression")
    public ResponseEntity<InscriptionDTO> updateProgression(@PathVariable Long id,
            @RequestParam Double progression) {
        InscriptionDTO updated = inscriptionService.updateProgression(id, progression);
        return ResponseEntity.ok(updated);
    }

    @PutMapping("/{id}/note")
    public ResponseEntity<InscriptionDTO> attribuerNote(@PathVariable Long id,
            @RequestParam Double note) {
        InscriptionDTO updated = inscriptionService.attribuerNote(id, note);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> annulerInscription(@PathVariable Long id) {
        inscriptionService.annulerInscription(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/cours/{coursId}/count")
    public ResponseEntity<Long> getNombreInscrits(@PathVariable Long coursId) {
        Long count = inscriptionService.getNombreInscrits(coursId);
        return ResponseEntity.ok(count);
    }

}