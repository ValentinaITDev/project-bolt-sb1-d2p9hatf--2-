package com.altiusacademy.controller;

import com.altiusacademy.model.enums.UserRole;
import com.altiusacademy.repository.SchoolRepository;
import com.altiusacademy.repository.SubmissionRepository;
import com.altiusacademy.repository.TaskRepository;
import com.altiusacademy.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
@Tag(name = "Public", description = "Endpoints públicos sin autenticación")
public class PublicController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SchoolRepository schoolRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @GetMapping("/dashboard")
    @Operation(summary = "Dashboard público con estadísticas generales")
    public ResponseEntity<Map<String, Object>> getPublicDashboard() {
        Map<String, Object> dashboard = new HashMap<>();
        
        dashboard.put("totalSchools", schoolRepository.countActiveSchools());
        dashboard.put("totalStudents", userRepository.countByRoleAndIsActiveTrue(UserRole.STUDENT));
        dashboard.put("totalTeachers", userRepository.countByRoleAndIsActiveTrue(UserRole.TEACHER));
        dashboard.put("totalTasks", taskRepository.count());
        dashboard.put("totalSubmissions", submissionRepository.count());
        
        return ResponseEntity.ok(dashboard);
    }

    @GetMapping("/schools/{id}/stats")
    @Operation(summary = "Estadísticas públicas de una escuela específica")
    public ResponseEntity<Map<String, Object>> getSchoolStats(@PathVariable Long id) {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalStudents", userRepository.countBySchoolIdAndRoleAndIsActiveTrue(id, UserRole.STUDENT));
        stats.put("totalTeachers", userRepository.countBySchoolIdAndRoleAndIsActiveTrue(id, UserRole.TEACHER));
        stats.put("totalTasks", taskRepository.countActiveTasksBySchoolId(id));
        stats.put("totalSubmissions", submissionRepository.countSubmissionsBySchoolId(id));
        
        // Calculate improvement metrics (mock data for now)
        stats.put("averageImprovement", 15.5); // Percentage
        stats.put("studentsInReinforcement", userRepository.countBySchoolIdAndRoleAndIsActiveTrue(id, UserRole.STUDENT) * 0.3);
        
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/health")
    @Operation(summary = "Health check del sistema")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> health = new HashMap<>();
        health.put("status", "UP");
        health.put("service", "Altius Academy API");
        health.put("version", "1.0.0");
        return ResponseEntity.ok(health);
    }
}