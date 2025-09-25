package com.altiusacademy.repository;

import com.altiusacademy.model.entity.School;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SchoolRepository extends JpaRepository<School, Long> {

    List<School> findByIsActiveTrue();

    boolean existsByEmail(String email);

    @Query("SELECT s FROM School s WHERE s.isActive = true ORDER BY s.name")
    List<School> findAllActiveOrderByName();

    @Query("SELECT COUNT(s) FROM School s WHERE s.isActive = true")
    long countActiveSchools();
}