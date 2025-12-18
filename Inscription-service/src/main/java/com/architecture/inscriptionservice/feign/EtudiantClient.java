package com.architecture.inscriptionservice.feign;

import com.architecture.inscriptionservice.DTOs.EtudiantDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "user-service")
public interface EtudiantClient {
    @GetMapping("/api/etudiants/{id}")
    EtudiantDTO getEtudiantById(@PathVariable("id") Long id);
    
    @GetMapping("/api/etudiants")
    List<Object> getAllEtudiants();
}
