
package com.example.employee.repository;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.employee.entity.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    // Search employees by name prefix
    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    // Search employees by minimum experience
    List<Employee> findByExperienceGreaterThanEqual(Integer experience);

    // Search employees by minimum salary
    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}
