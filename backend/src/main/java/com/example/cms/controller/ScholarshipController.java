package com.example.cms.controller;

import com.example.cms.model.ScholarshipApplication;
import com.example.cms.repository.ScholarshipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scholarships")
public class ScholarshipController {

    @Autowired
    private ScholarshipRepository scholarshipRepository;

    @GetMapping
    public List<ScholarshipApplication> getAllScholarships() {
        return scholarshipRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<ScholarshipApplication> applyForScholarship(@RequestBody ScholarshipApplication application) {
        ScholarshipApplication savedApplication = scholarshipRepository.save(application);
        return ResponseEntity.ok(savedApplication);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ScholarshipApplication> getScholarshipById(@PathVariable Long id) {
        return scholarshipRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}