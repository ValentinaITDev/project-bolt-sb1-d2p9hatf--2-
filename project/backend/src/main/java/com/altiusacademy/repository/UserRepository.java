package com.altiusacademy.repository;

import com.altiusacademy.model.entity.User;
import com.altiusacademy.model.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRole(UserRole role);

    List<User> findBySchoolIdAndRole(Long schoolId, UserRole role);

    List<User> findBySchoolId(Long schoolId);

    List<User> findByIsActiveTrue();

    @Query("SELECT u FROM User u WHERE u.school.id = :schoolId AND u.isActive = true")
    List<User> findActiveUsersBySchoolId(@Param("schoolId") Long schoolId);

    @Query("SELECT COUNT(u) FROM User u WHERE u.role = :role AND u.isActive = true")
    long countByRoleAndIsActiveTrue(@Param("role") UserRole role);

    @Query("SELECT COUNT(u) FROM User u WHERE u.school.id = :schoolId AND u.role = :role AND u.isActive = true")
    long countBySchoolIdAndRoleAndIsActiveTrue(@Param("schoolId") Long schoolId, @Param("role") UserRole role);
}