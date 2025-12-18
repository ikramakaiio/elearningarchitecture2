package com.architecture.userservice.Controllers;

import com.architecture.userservice.DTOs.CreateProfesseurRequest;
import com.architecture.userservice.DTOs.ProfesseurDTO;
import com.architecture.userservice.DTOs.LoginRequest;
import com.architecture.userservice.services.ProfesseurService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/professeurs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProfesseurController {
    private final ProfesseurService professeurService;

    @PostMapping
    public ResponseEntity<ProfesseurDTO> createProfessor(
            @Valid @RequestBody CreateProfesseurRequest request) {
        ProfesseurDTO professor = professeurService.createProfesseur(request);
        return new ResponseEntity<>(professor, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<ProfesseurDTO> login(@RequestBody LoginRequest loginRequest) {
        ProfesseurDTO professor = professeurService.getProfesseurByEmail(loginRequest.getEmail());
        // In a real app, verify password here.
        return ResponseEntity.ok(professor);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfesseurDTO> getProfessorById(@PathVariable Long id) {
        ProfesseurDTO professor = professeurService.getProfesseurById(id);
        return ResponseEntity.ok(professor);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<ProfesseurDTO> getProfessorByEmail(
            @PathVariable String email) {
        ProfesseurDTO professor = professeurService.getProfesseurByEmail(email);
        return ResponseEntity.ok(professor);
    }

    @GetMapping
    public ResponseEntity<List<ProfesseurDTO>> getAllProfessors() {
        List<ProfesseurDTO> professors = professeurService.getAllProfesseurs();
        return ResponseEntity.ok(professors);
    }

    @GetMapping("/specialization/{specialization}")
    public ResponseEntity<List<ProfesseurDTO>> getProfessorsBySpecialization(
            @PathVariable String specialization) {
        List<ProfesseurDTO> professors = professeurService.getProfesseursBySpecialization(specialization);
        return ResponseEntity.ok(professors);
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProfesseurDTO>> searchProfessors(
            @RequestParam String keyword) {
        List<ProfesseurDTO> professors = professeurService.searchProfesseurs(keyword);
        return ResponseEntity.ok(professors);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProfesseurDTO> updateProfessor(
            @PathVariable Long id,
            @Valid @RequestBody CreateProfesseurRequest request) {
        ProfesseurDTO professor = professeurService.updateProfesseur(id, request);
        return ResponseEntity.ok(professor);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProfessor(@PathVariable Long id) {
        professeurService.deleteProfesseur(id);
        return ResponseEntity.noContent().build();
    }
}