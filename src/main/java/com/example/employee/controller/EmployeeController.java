
package com.example.employee.controller;

import java.math.BigDecimal;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.employee.entity.Employee;
import com.example.employee.service.EmployeeService;

@RestController
@RequestMapping("/api/v1/employees")
@CrossOrigin
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add employee
    @PostMapping
    public ResponseEntity<Employee> createEmployee(
            @Valid @RequestBody Employee employee) {

        Employee savedEmployee =
                employeeService.createEmployee(employee);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedEmployee);
    }

    // Get all employees
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {

        return ResponseEntity.ok(
                employeeService.getAllEmployees()
        );
    }

    // Get employee by ID
    @GetMapping("/{empNo}")
    public ResponseEntity<Employee> getEmployeeById(
            @PathVariable Integer empNo) {

        return ResponseEntity.ok(
                employeeService.getEmployeeById(empNo)
        );
    }

    // Update employee
    @PutMapping("/{empNo}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable Integer empNo,
            @Valid @RequestBody Employee employee) {

        Employee updatedEmployee =
                employeeService.updateEmployee(empNo, employee);

        return ResponseEntity.ok(updatedEmployee);
    }

    // Delete employee
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Integer empNo) {

        employeeService.deleteEmployee(empNo);

        return ResponseEntity.noContent().build();
    }

    // Search by name prefix
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<Employee>> findByNamePrefix(
            @RequestParam String letter) {

        return ResponseEntity.ok(
                employeeService.findByNamePrefix(letter)
        );
    }

    // Search by minimum experience
    @GetMapping("/reports/experience")
    public ResponseEntity<List<Employee>> findByMinimumExperience(
            @RequestParam int years) {

        return ResponseEntity.ok(
                employeeService.findWithMinimumExperience(years)
        );
    }

    // Search by minimum salary
    @GetMapping("/reports/salary")
    public ResponseEntity<List<Employee>> findByMinimumSalary(
            @RequestParam BigDecimal minSalary) {

        return ResponseEntity.ok(
                employeeService.findByMinimumSalary(minSalary)
        );
    }
}
