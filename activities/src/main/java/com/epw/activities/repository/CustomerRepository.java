package com.epw.activities.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.epw.activities.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByEmailAndIdNot(String email, Long id);
}
