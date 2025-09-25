package com.altiusacademy.repository;

import com.altiusacademy.model.entity.Task;
import com.altiusacademy.model.enums.TaskType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByTeacherId(Long teacherId);

    List<Task> findBySubjectId(Long subjectId);

    List<Task> findByIsActiveTrue();

    @Query("SELECT t FROM Task t WHERE t.teacher.id = :teacherId AND t.isActive = true ORDER BY t.createdAt DESC")
    List<Task> findActiveTasksByTeacherId(@Param("teacherId") Long teacherId);

    @Query("SELECT t FROM Task t WHERE t.subject.id = :subjectId AND t.isActive = true ORDER BY t.dueDate ASC")
    List<Task> findActiveTasksBySubjectId(@Param("subjectId") Long subjectId);

    @Query("SELECT t FROM Task t WHERE t.teacher.school.id = :schoolId AND t.isActive = true")
    List<Task> findActiveTasksBySchoolId(@Param("schoolId") Long schoolId);

    @Query("SELECT COUNT(t) FROM Task t WHERE t.teacher.id = :teacherId AND t.isActive = true")
    long countActiveTasksByTeacherId(@Param("teacherId") Long teacherId);

    @Query("SELECT COUNT(t) FROM Task t WHERE t.teacher.school.id = :schoolId AND t.isActive = true")
    long countActiveTasksBySchoolId(@Param("schoolId") Long schoolId);

    List<Task> findByTypeAndIsActiveTrue(TaskType type);

    @Query("SELECT t FROM Task t WHERE t.dueDate BETWEEN :startDate AND :endDate AND t.isActive = true")
    List<Task> findTasksByDueDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
}