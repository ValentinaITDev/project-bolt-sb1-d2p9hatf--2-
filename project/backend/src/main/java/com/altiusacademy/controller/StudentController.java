package com.altiusacademy.controller;

import com.altiusacademy.model.dto.request.SubmitTaskRequest;
import com.altiusacademy.model.entity.Submission;
import com.altiusacademy.model.entity.Task;
import com.altiusacademy.security.UserPrincipal;
import com.altiusacademy.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@PreAuthorize("hasRole('STUDENT')")
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Student", description = "Endpoints para estudiantes")
public class StudentController {

    @Autowired
    private TaskService taskService;

    @GetMapping("/tasks")
    @Operation(summary = "Listar tareas disponibles")
    public ResponseEntity<List<Task>> getAvailableTasks() {
        // In a real implementation, this would filter tasks assigned to the student
        List<Task> tasks = taskService.getAllTasks();
        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/tasks/{id}")
    @Operation(summary = "Ver detalles de una tarea")
    public ResponseEntity<Task> getTask(@PathVariable Long id) {
        Task task = taskService.getTaskById(id);
        return ResponseEntity.ok(task);
    }

    @PostMapping("/tasks/{id}/submit")
    @Operation(summary = "Entregar tarea")
    public ResponseEntity<Submission> submitTask(@PathVariable Long id,
                                               @Valid @RequestBody SubmitTaskRequest request,
                                               @AuthenticationPrincipal UserPrincipal currentUser) {
        Submission submission = taskService.submitTask(id, currentUser.getId(), request);
        return ResponseEntity.ok(submission);
    }

    @GetMapping("/submissions")
    @Operation(summary = "Ver mis entregas")
    public ResponseEntity<List<Submission>> getMySubmissions(@AuthenticationPrincipal UserPrincipal currentUser) {
        List<Submission> submissions = taskService.getStudentSubmissions(currentUser.getId());
        return ResponseEntity.ok(submissions);
    }

    @GetMapping("/submissions/{id}")
    @Operation(summary = "Ver detalles de una entrega")
    public ResponseEntity<Submission> getSubmission(@PathVariable Long id,
                                                   @AuthenticationPrincipal UserPrincipal currentUser) {
        // In a real implementation, verify the submission belongs to the current student
        // For now, we'll assume it's accessible
        return ResponseEntity.ok().build();
    }

    @GetMapping("/progress")
    @Operation(summary = "Ver progreso académico")
    public ResponseEntity<?> getProgress(@AuthenticationPrincipal UserPrincipal currentUser) {
        // This would return progress statistics
        // For now, return a simple response
        return ResponseEntity.ok().body("Progress data would be here");
    }
}