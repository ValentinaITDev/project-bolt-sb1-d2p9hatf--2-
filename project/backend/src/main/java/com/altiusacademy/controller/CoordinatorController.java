package com.altiusacademy.controller;

import com.altiusacademy.model.dto.response.UserResponse;
import com.altiusacademy.model.enums.UserRole;
import com.altiusacademy.repository.SubmissionRepository;
import com.altiusacademy.repository.TaskRepository;
import com.altiusacademy.repository.UserRepository;
import com.altiusacademy.security.UserPrincipal;
import com.altiusacademy.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/coordinator")
@PreAuthorize("hasRole('COORDINATOR')")
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Coordinator", description = "Endpoints para coordinadores")
public class CoordinatorController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @GetMapping("/teachers")
    @Operation(summary = "Listar profesores de la institución")
    public ResponseEntity<List<UserResponse>> getSchoolTeachers(@AuthenticationPrincipal UserPrincipal currentUser) {
        // Get current user to find their school
        UserResponse coordinator = userService.getUserById(currentUser.getId());
        if (coordinator.getSchoolId() == null) {
            return ResponseEntity.badRequest().build();
        }
        
        List<UserResponse> teachers = userRepository.findBySchoolIdAndRole(coordinator.getSchoolId(), UserRole.TEACHER)
                .stream()
                .map(user -> {
                    UserResponse response = new UserResponse();
                    response.setId(user.getId());
                    response.setEmail(user.getEmail());
                    response.setFirstName(user.getFirstName());
                    response.setLastName(user.getLastName());
                    response.setRole(user.getRole());
                    response.setIsActive(user.getIsActive());
                    return response;
                })
                .toList();
        
        return ResponseEntity.ok(teachers);
    }

    @GetMapping("/students")
    @Operation(summary = "Listar estudiantes de la institución")
    public ResponseEntity<List<UserResponse>> getSchoolStudents(@AuthenticationPrincipal UserPrincipal currentUser) {
        UserResponse coordinator = userService.getUserById(currentUser.getId());
        if (coordinator.getSchoolId() == null) {
            return ResponseEntity.badRequest().build();
        }
        
        List<UserResponse> students = userRepository.findBySchoolIdAndRole(coordinator.getSchoolId(), UserRole.STUDENT)
                .stream()
                .map(user -> {
                    UserResponse response = new UserResponse();
                    response.setId(user.getId());
                    response.setEmail(user.getEmail());
                    response.setFirstName(user.getFirstName());
                    response.setLastName(user.getLastName());
                    response.setRole(user.getRole());
                    response.setIsActive(user.getIsActive());
                    return response;
                })
                .toList();
        
        return ResponseEntity.ok(students);
    }

    @GetMapping("/statistics")
    @Operation(summary = "Ver estadísticas de la institución")
    public ResponseEntity<Map<String, Object>> getSchoolStatistics(@AuthenticationPrincipal UserPrincipal currentUser) {
        UserResponse coordinator = userService.getUserById(currentUser.getId());
        if (coordinator.getSchoolId() == null) {
            return ResponseEntity.badRequest().build();
        }
        
        Long schoolId = coordinator.getSchoolId();
        
        Map<String, Object> statistics = new HashMap<>();
        statistics.put("totalTeachers", userRepository.countBySchoolIdAndRoleAndIsActiveTrue(schoolId, UserRole.TEACHER));
        statistics.put("totalStudents", userRepository.countBySchoolIdAndRoleAndIsActiveTrue(schoolId, UserRole.STUDENT));
        statistics.put("totalTasks", taskRepository.countActiveTasksBySchoolId(schoolId));
        statistics.put("totalSubmissions", submissionRepository.countSubmissionsBySchoolId(schoolId));
        
        return ResponseEntity.ok(statistics);
    }

    @GetMapping("/reports/performance")
    @Operation(summary = "Reporte de rendimiento por materia")
    public ResponseEntity<Map<String, Object>> getPerformanceReport(@AuthenticationPrincipal UserPrincipal currentUser) {
        // This would generate performance reports
        Map<String, Object> report = new HashMap<>();
        report.put("message", "Performance report would be generated here");
        return ResponseEntity.ok(report);
    }

    @GetMapping("/reports/activities")
    @Operation(summary = "Reporte de actividades de profesores")
    public ResponseEntity<Map<String, Object>> getActivitiesReport(@AuthenticationPrincipal UserPrincipal currentUser) {
        // This would generate activities report
        Map<String, Object> report = new HashMap<>();
        report.put("message", "Activities report would be generated here");
        return ResponseEntity.ok(report);
    }
}