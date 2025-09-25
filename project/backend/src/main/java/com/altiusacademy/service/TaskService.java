package com.altiusacademy.service;

import com.altiusacademy.model.dto.request.CreateTaskRequest;
import com.altiusacademy.model.dto.request.SubmitTaskRequest;
import com.altiusacademy.model.entity.Subject;
import com.altiusacademy.model.entity.Submission;
import com.altiusacademy.model.entity.Task;
import com.altiusacademy.model.entity.User;
import com.altiusacademy.model.enums.SubmissionStatus;
import com.altiusacademy.repository.SubjectRepository;
import com.altiusacademy.repository.SubmissionRepository;
import com.altiusacademy.repository.TaskRepository;
import com.altiusacademy.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    public List<Task> getAllTasks() {
        return taskRepository.findByIsActiveTrue();
    }

    public List<Task> getTasksByTeacher(Long teacherId) {
        return taskRepository.findActiveTasksByTeacherId(teacherId);
    }

    public List<Task> getTasksBySubject(Long subjectId) {
        return taskRepository.findActiveTasksBySubjectId(subjectId);
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
    }

    public Task createTask(CreateTaskRequest request, Long teacherId) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setType(request.getType());
        task.setContent(request.getContent());
        task.setCorrectAnswer(request.getCorrectAnswer());
        task.setPoints(request.getPoints());
        task.setDueDate(request.getDueDate());
        task.setTeacher(teacher);
        task.setSubject(subject);

        return taskRepository.save(task);
    }

    public Task updateTask(Long id, CreateTaskRequest request) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));

        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setType(request.getType());
        task.setContent(request.getContent());
        task.setCorrectAnswer(request.getCorrectAnswer());
        task.setPoints(request.getPoints());
        task.setDueDate(request.getDueDate());
        task.setSubject(subject);

        return taskRepository.save(task);
    }

    public void deleteTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        task.setIsActive(false);
        taskRepository.save(task);
    }

    public Submission submitTask(Long taskId, Long studentId, SubmitTaskRequest request) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // Check if already submitted
        Optional<Submission> existingSubmission = submissionRepository.findByTaskIdAndStudentId(taskId, studentId);
        if (existingSubmission.isPresent()) {
            throw new RuntimeException("Task already submitted");
        }

        Submission submission = new Submission(task, student, request.getAnswer());
        
        // Auto-grade if possible
        if (task.getCorrectAnswer() != null && !task.getCorrectAnswer().isEmpty()) {
            boolean isCorrect = task.getCorrectAnswer().trim().equalsIgnoreCase(request.getAnswer().trim());
            submission.setIsCorrect(isCorrect);
            submission.setScore(isCorrect ? task.getPoints().doubleValue() : 0.0);
            submission.setStatus(SubmissionStatus.GRADED);
            submission.setGradedAt(LocalDateTime.now());
            submission.setFeedback(isCorrect ? "¡Correcto! Excelente trabajo." : "Incorrecto. Revisa la respuesta correcta.");
        }

        return submissionRepository.save(submission);
    }

    public List<Submission> getTaskSubmissions(Long taskId) {
        return submissionRepository.findByTaskIdOrderBySubmittedAtDesc(taskId);
    }

    public List<Submission> getStudentSubmissions(Long studentId) {
        return submissionRepository.findByStudentIdOrderBySubmittedAtDesc(studentId);
    }

    public Submission gradeSubmission(Long submissionId, Double score, String feedback, Long graderId) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        User grader = userRepository.findById(graderId)
                .orElseThrow(() -> new RuntimeException("Grader not found"));

        submission.setScore(score);
        submission.setFeedback(feedback);
        submission.setStatus(SubmissionStatus.GRADED);
        submission.setGradedAt(LocalDateTime.now());
        submission.setGradedBy(grader);
        submission.setIsCorrect(score >= (submission.getTask().getPoints() * 0.6)); // 60% threshold

        return submissionRepository.save(submission);
    }
}