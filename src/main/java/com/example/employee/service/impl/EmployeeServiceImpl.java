
package com.example.employee.service.impl;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.employee.entity.Employee;
import com.example.employee.repository.EmployeeRepository;
import com.example.employee.service.EmployeeService;

@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // Add employee
    @Override
    public Employee createEmployee(Employee employee) {
        employee.setEmpNo(null);
        return employeeRepository.save(employee);
    }

    // Get all employees
    @Override
    @Transactional(readOnly = true)
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Get employee by ID
    @Override
    @Transactional(readOnly = true)
    public Employee getEmployeeById(Integer empNo) {
        return employeeRepository.findById(empNo)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Employee not found with ID: " + empNo
                ));
    }

    // Update employee
    @Override
    public Employee updateEmployee(Integer empNo, Employee employee) {

        Employee existingEmployee = getEmployeeById(empNo);

        existingEmployee.setEmpName(employee.getEmpName());
        existingEmployee.setDoj(employee.getDoj());
        existingEmployee.setExperience(employee.getExperience());
        existingEmployee.setGender(employee.getGender());
        existingEmployee.setBsalary(employee.getBsalary());

        return employeeRepository.save(existingEmployee);
    }

    // Delete employee
    @Override
    public void deleteEmployee(Integer empNo) {
        Employee employee = getEmployeeById(empNo);
        employeeRepository.delete(employee);
    }

    // Search by name prefix
    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByNamePrefix(String letter) {

        if (letter == null || letter.isBlank()) {
            throw new IllegalArgumentException(
                    "Name prefix cannot be empty"
            );
        }

        return employeeRepository.findByEmpNameStartingWithIgnoreCase(
                letter.trim()
        );
    }

    // Search by minimum experience
    @Override
    @Transactional(readOnly = true)
    public List<Employee> findWithMinimumExperience(int years) {

        if (years < 0) {
            throw new IllegalArgumentException(
                    "Experience cannot be negative"
            );
        }

        return employeeRepository.findByExperienceGreaterThanEqual(years);
    }

    // Search by minimum salary
    @Override
    @Transactional(readOnly = true)
    public List<Employee> findByMinimumSalary(BigDecimal minSalary) {

        if (minSalary == null || minSalary.signum() < 0) {
            throw new IllegalArgumentException(
                    "Minimum salary cannot be negative"
            );
        }

        return employeeRepository.findByBsalaryGreaterThanEqual(minSalary);
    }
}
