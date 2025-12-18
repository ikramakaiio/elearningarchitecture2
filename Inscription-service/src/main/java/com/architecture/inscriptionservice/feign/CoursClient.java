package com.architecture.inscriptionservice.feign;

import com.architecture.inscriptionservice.DTOs.CoursDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "cours-service")
public interface CoursClient {
    @GetMapping("/api/cours/{id}")
    CoursDTO getCoursById(@PathVariable("id") Long id);
}
