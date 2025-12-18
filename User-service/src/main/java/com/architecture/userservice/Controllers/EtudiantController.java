package com.architecture.userservice.Controllers;

import com.architecture.userservice.DTOs.CreateEtudiantRequest;
import com.architecture.userservice.DTOs.EtudiantDTO;
import com.architecture.userservice.DTOs.LoginRequest;
import com.architecture.userservice.entities.EtudiantStatus;
import com.architecture.userservice.services.EtudiantService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/etudiants")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EtudiantController {
    private final EtudiantService etudiantService;

    @PostMapping
    public ResponseEntity<EtudiantDTO> createStudent(
            @Valid @RequestBody CreateEtudiantRequest request) {
        EtudiantDTO student = etudiantService.createEtudiant(request);
        return new ResponseEntity<>(student, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<EtudiantDTO> login(@RequestBody LoginRequest loginRequest) {
        EtudiantDTO student = etudiantService.getEtudiantByEmail(loginRequest.getEmail());
        // In a real app, verify password here.
        return ResponseEntity.ok(student);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EtudiantDTO> getStudentById(@PathVariable Long id) {
        EtudiantDTO student = etudiantService.getEtudiantById(id);
        return ResponseEntity.ok(student);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<EtudiantDTO> getStudentByEmail(@PathVariable String email) {
        EtudiantDTO student = etudiantService.getEtudiantByEmail(email);
        return ResponseEntity.ok(student);
    }

    @GetMapping
    public ResponseEntity<List<EtudiantDTO>> getAllStudents() {
        List<EtudiantDTO> students = etudiantService.getAllEtudiants();
        return ResponseEntity.ok(students);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<EtudiantDTO>> getStudentsByStatus(
            @PathVariable EtudiantStatus status) {
        List<EtudiantDTO> students = etudiantService.getEtudiantByStatus(status);
        return ResponseEntity.ok(students);
    }

    @GetMapping("/search")
    public ResponseEntity<List<EtudiantDTO>> searchStudents(
            @RequestParam String keyword) {
        List<EtudiantDTO> students = etudiantService.searchEtudiants(keyword);
        return ResponseEntity.ok(students);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EtudiantDTO> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody CreateEtudiantRequest request) {
        EtudiantDTO Etudiant = etudiantService.updateEtudiant(id, request);
        return ResponseEntity.ok(Etudiant);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<EtudiantDTO> updateEtudiantStatus(
            @PathVariable Long id,
            @RequestParam EtudiantStatus status) {
        EtudiantDTO Etudiant = etudiantService.updateEtudiantStatus(id, status);
        return ResponseEntity.ok(Etudiant);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEtudiant(@PathVariable Long id) {
        etudiantService.deleteEtudiant(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/certificate/{coursId}")
    public ResponseEntity<byte[]> downloadCertificate(
            @PathVariable Long id,
            @PathVariable Long coursId) {
        try {
            EtudiantDTO student = etudiantService.getEtudiantById(id);
            // In a real app, fetch course title from cours-service
            String courseTitle = "Course " + coursId;
            Double note = 15.0; // In a real app, fetch from inscription-service
            
            byte[] pdfBytes = etudiantService.generateCertificate(student, courseTitle, note);
            
            return ResponseEntity.ok()
                    .header("Content-Type", "application/pdf")
                    .header("Content-Disposition", "attachment; filename=certificate.pdf")
                    .body(pdfBytes);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}