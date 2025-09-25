package com.altiusacademy.repository;

import com.altiusacademy.model.entity.Submission;
import com.altiusacademy.model.enums.SubmissionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {

    List<Submission> findByStudentId(Long studentId);

    List<Submission> findByTaskId(Long taskId);

    Optional<Submission> findByTaskIdAndStudentId(Long taskId, Long studentId);

    List<Submission> findByStatus(SubmissionStatus status);

    @Query("SELECT s FROM Submission s WHERE s.student.id = :studentId ORDER BY s.submittedAt DESC")
    List<Submission> findByStudentIdOrderBySubmittedAtDesc(@Param("studentId") Long studentId);

    @Query("SELECT s FROM Submission s WHERE s.task.id = :taskId ORDER BY s.submittedAt DESC")
    List<Submission> findByTaskIdOrderBySubmittedAtDesc(@Param("taskId") Long taskId);

    @Query("SELECT s FROM Submission s WHERE s.task.teacher.id = :teacherId ORDER BY s.submittedAt DESC")
    List<Submission> findByTeacherId(@Param("teacherId") Long teacherId);

    @Query("SELECT AVG(s.score) FROM Submission s WHERE s.student.id = :studentId AND s.status = 'GRADED'")
    Double findAverageScoreByStudentId(@Param("studentId") Long studentId);

    @Query("SELECT AVG(s.score) FROM Submission s WHERE s.task.subject.id = :subjectId AND s.status = 'GRADED'")
    Double findAverageScoreBySubjectId(@Param("subjectId") Long subjectId);

    @Query("SELECT COUNT(s) FROM Submission s WHERE s.student.school.id = :schoolId")
    long countSubmissionsBySchoolId(@Param("schoolId") Long schoolId);

    @Query("SELECT COUNT(s) FROM Submission s WHERE s.status = :status")
    long countByStatus(@Param("status") SubmissionStatus status);

    @Query("SELECT s FROM Submission s WHERE s.student.school.id = :schoolId AND s.status = 'GRADED'")
    List<Submission> findGradedSubmissionsBySchoolId(@Param("schoolId") Long schoolId);
}