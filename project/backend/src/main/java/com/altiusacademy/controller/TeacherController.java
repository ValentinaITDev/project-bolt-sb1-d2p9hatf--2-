package com.altiusacademy.controller;

import com.altiusacademy.model.dto.request.CreateTaskRequest;
import com.altiusacademy.model.entity.Submission;
import com.altiusacademy.model.entity.Task;
import com.altiusacademy.security.UserPrincipal;
import com.altiusacademy.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher")
@PreAuthorize("hasRole('TEACHER')")
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Teacher", description = "Endpoints para profesores")
public class TeacherController {

    @Autowired
    private TaskService taskService;

    @GetMapping("/tasks")
    @Operation(summary = "Listar tareas del profesor")
    public ResponseEntity<List<Task>> getMyTasks(@AuthenticationPrincipal UserPrincipal currentUser) {
        List<Task> tasks = taskService.getTasksByTeacher(currentUser.getId());
        return ResponseEntity.ok(tasks);
    }

    @PostMapping("/tasks")
    @Operation(summary = "Crear nueva tarea")
    public ResponseEntity<Task> createTask(@Valid @RequestBody CreateTaskRequest request,
                                         @AuthenticationPrincipal UserPrincipal currentUser) {
        Task task = taskService.createTask(request, currentUser.getId());
        return ResponseEntity.ok(task);
    }

    @PutMapping("/tasks/{id}")
    @Operation(summary = "Actualizar tarea")
    public ResponseEntity<Task> updateTask(@PathVariable Long id,
                                         @Valid @RequestBody CreateTaskRequest request,
                                         @AuthenticationPrincipal UserPrincipal currentUser) {
        // Verify task belongs to current teacher
        Task existingTask = taskService.getTaskById(id);
        if (!existingTask.getTeacher().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        Task task = taskService.updateTask(id, request);
        return ResponseEntity.ok(task);
    }

    @DeleteMapping("/tasks/{id}")
    @Operation(summary = "Eliminar tarea")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id,
                                         @AuthenticationPrincipal UserPrincipal currentUser) {
        // Verify task belongs to current teacher
        Task existingTask = taskService.getTaskById(id);
        if (!existingTask.getTeacher().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        taskService.deleteTask(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/tasks/{id}/submissions")
    @Operation(summary = "Ver entregas de una tarea")
    public ResponseEntity<List<Submission>> getTaskSubmissions(@PathVariable Long id,
                                                             @AuthenticationPrincipal UserPrincipal currentUser) {
        // Verify task belongs to current teacher
        Task task = taskService.getTaskById(id);
        if (!task.getTeacher().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        List<Submission> submissions = taskService.getTaskSubmissions(id);
        return ResponseEntity.ok(submissions);
    }

    @PutMapping("/submissions/{id}/grade")
    @Operation(summary = "Calificar entrega")
    public ResponseEntity<Submission> gradeSubmission(@PathVariable Long id,
                                                    @RequestParam Double score,
                                                    @RequestParam(required = false) String feedback,
                                                    @AuthenticationPrincipal UserPrincipal currentUser) {
        Submission submission = taskService.gradeSubmission(id, score, feedback, currentUser.getId());
        return ResponseEntity.ok(submission);
    }

    @GetMapping("/submissions")
    @Operation(summary = "Ver todas las entregas pendientes de calificar")
    public ResponseEntity<List<Submission>> getPendingSubmissions(@AuthenticationPrincipal UserPrincipal currentUser) {
        // This would need to be implemented in TaskService
        // For now, return empty list
        return ResponseEntity.ok(List.of());
    }
}