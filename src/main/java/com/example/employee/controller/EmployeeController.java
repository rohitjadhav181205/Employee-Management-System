package com.example.employee.controller;

import java.math.BigDecimal;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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

    @PostMapping
    public ResponseEntity<Employee> createEmployee(@Valid @RequestBody Employee employee) {
        return ResponseEntity.status(HttpStatus.CREATED).body(employeeService.createEmployee(employee));
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    @GetMapping("/{empNo}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable Integer empNo) {
        return ResponseEntity.ok(employeeService.getEmployeeById(empNo));
    }

    @PutMapping("/{empNo}")
    public ResponseEntity<Employee> updateEmployee(@PathVariable Integer empNo,
                                                   @Valid @RequestBody Employee employee) {
        return ResponseEntity.ok(employeeService.updateEmployee(empNo, employee));
    }

    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Integer empNo) {
        employeeService.deleteEmployee(empNo);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/prefix")
    public ResponseEntity<List<Employee>> findByPrefix(@RequestParam String letter) {
        return ResponseEntity.ok(employeeService.findByNamePrefix(letter));
    }

    @GetMapping("/reports/experience")
    public ResponseEntity<List<Employee>> findByExperience(@RequestParam int years) {
        if (years < 0) {
            throw new IllegalArgumentException("Years must be zero or greater");
        }
        return ResponseEntity.ok(employeeService.findWithMinimumExperience(years));
    }

    @GetMapping("/reports/salary")
    public ResponseEntity<List<Employee>> findBySalary(@RequestParam BigDecimal minSalary) {
        if (minSalary.signum() < 0) {
            throw new IllegalArgumentException("Minimum salary cannot be negative");
        }
        return ResponseEntity.ok(employeeService.findByMinimumSalary(minSalary));
    }
}
