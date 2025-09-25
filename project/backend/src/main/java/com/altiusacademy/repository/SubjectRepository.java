package com.altiusacademy.repository;

import com.altiusacademy.model.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {

    List<Subject> findByIsActiveTrue();

    @Query("SELECT s FROM Subject s WHERE s.isActive = true ORDER BY s.name")
    List<Subject> findAllActiveOrderByName();

    boolean existsByName(String name);
}