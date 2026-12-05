package com.loagma.hire.admin.repository;

import com.loagma.hire.admin.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/** Persistence operations for the seeded administrator identity. */
public interface AdminRepository extends JpaRepository<Admin, Long> {

    Optional<Admin> findByEmailIgnoreCase(String email);
}
