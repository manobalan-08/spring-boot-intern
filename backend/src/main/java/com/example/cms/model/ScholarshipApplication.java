package com.example.cms.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Column;

@Entity
public class ScholarshipApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String applicantName;

    @Column(nullable = false)
    private String scholarshipDetails;

    @Column(nullable = false)
    private String status;

    // Constructors
    public ScholarshipApplication() {
    }

    public ScholarshipApplication(String applicantName, String scholarshipDetails, String status) {
        this.applicantName = applicantName;
        this.scholarshipDetails = scholarshipDetails;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getApplicantName() {
        return applicantName;
    }

    public void setApplicantName(String applicantName) {
        this.applicantName = applicantName;
    }

    public String getScholarshipDetails() {
        return scholarshipDetails;
    }

    public void setScholarshipDetails(String scholarshipDetails) {
        this.scholarshipDetails = scholarshipDetails;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}