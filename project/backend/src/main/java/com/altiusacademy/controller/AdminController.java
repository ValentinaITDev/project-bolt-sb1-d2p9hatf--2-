package com.altiusacademy.controller;

import com.altiusacademy.model.dto.request.CreateUserRequest;
import com.altiusacademy.model.dto.response.UserResponse;
import com.altiusacademy.model.entity.School;
import com.altiusacademy.model.entity.Subject;
import com.altiusacademy.model.enums.UserRole;
import com.altiusacademy.repository.SchoolRepository;
import com.altiusacademy.repository.SubjectRepository;
import com.altiusacademy.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Admin", description = "Endpoints para administradores del sistema")
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private SchoolRepository schoolRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    // User Management
    @GetMapping("/users")
    @Operation(summary = "Listar todos los usuarios")
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/users/role/{role}")
    @Operation(summary = "Listar usuarios por rol")
    public ResponseEntity<List<UserResponse>> getUsersByRole(@PathVariable UserRole role) {
        return ResponseEntity.ok(userService.getUsersByRole(role));
    }

    @PostMapping("/users")
    @Operation(summary = "Crear nuevo usuario")
    public ResponseEntity<UserResponse> createUser(@Valid @RequestBody CreateUserRequest request) {
        return ResponseEntity.ok(userService.createUser(request));
    }

    @PutMapping("/users/{id}")
    @Operation(summary = "Actualizar usuario")
    public ResponseEntity<UserResponse> updateUser(@PathVariable Long id, @Valid @RequestBody CreateUserRequest request) {
        return ResponseEntity.ok(userService.updateUser(id, request));
    }

    @DeleteMapping("/users/{id}")
    @Operation(summary = "Desactivar usuario")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/users/{id}/activate")
    @Operation(summary = "Activar usuario")
    public ResponseEntity<Void> activateUser(@PathVariable Long id) {
        userService.activateUser(id);
        return ResponseEntity.ok().build();
    }

    // School Management
    @GetMapping("/schools")
    @Operation(summary = "Listar todas las escuelas")
    public ResponseEntity<List<School>> getAllSchools() {
        return ResponseEntity.ok(schoolRepository.findAll());
    }

    @PostMapping("/schools")
    @Operation(summary = "Crear nueva escuela")
    public ResponseEntity<School> createSchool(@Valid @RequestBody School school) {
        return ResponseEntity.ok(schoolRepository.save(school));
    }

    @PutMapping("/schools/{id}")
    @Operation(summary = "Actualizar escuela")
    public ResponseEntity<School> updateSchool(@PathVariable Long id, @Valid @RequestBody School schoolDetails) {
        School school = schoolRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("School not found"));
        
        school.setName(schoolDetails.getName());
        school.setAddress(schoolDetails.getAddress());
        school.setPhone(schoolDetails.getPhone());
        school.setEmail(schoolDetails.getEmail());
        school.setDirector(schoolDetails.getDirector());
        school.setType(schoolDetails.getType());
        
        return ResponseEntity.ok(schoolRepository.save(school));
    }

    @DeleteMapping("/schools/{id}")
    @Operation(summary = "Desactivar escuela")
    public ResponseEntity<Void> deleteSchool(@PathVariable Long id) {
        School school = schoolRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("School not found"));
        school.setIsActive(false);
        schoolRepository.save(school);
        return ResponseEntity.ok().build();
    }

    // Subject Management
    @GetMapping("/subjects")
    @Operation(summary = "Listar todas las materias")
    public ResponseEntity<List<Subject>> getAllSubjects() {
        return ResponseEntity.ok(subjectRepository.findAll());
    }

    @PostMapping("/subjects")
    @Operation(summary = "Crear nueva materia")
    public ResponseEntity<Subject> createSubject(@Valid @RequestBody Subject subject) {
        return ResponseEntity.ok(subjectRepository.save(subject));
    }

    @PutMapping("/subjects/{id}")
    @Operation(summary = "Actualizar materia")
    public ResponseEntity<Subject> updateSubject(@PathVariable Long id, @Valid @RequestBody Subject subjectDetails) {
        Subject subject = subjectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Subject not found"));
        
        subject.setName(subjectDetails.getName());
        subject.setDescription(subjectDetails.getDescription());
        subject.setColor(subjectDetails.getColor());
        
        return ResponseEntity.ok(subjectRepository.save(subject));
    }

    @DeleteMapping("/subjects/{id}")
    @Operation(summary = "Desactivar materia")
    public ResponseEntity<Void> deleteSubject(@PathVariable Long id) {
        Subject subject = subjectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Subject not found"));
        subject.setIsActive(false);
        subjectRepository.save(subject);
        return ResponseEntity.ok().build();
    }
}