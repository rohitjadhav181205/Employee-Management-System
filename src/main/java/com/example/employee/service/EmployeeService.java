
package com.example.employee.service;

import java.math.BigDecimal;
import java.util.List;

import com.example.employee.entity.Employee;

public interface EmployeeService {

    Employee createEmployee(Employee employee);

    List<Employee> getAllEmployees();

    Employee getEmployeeById(Integer empNo);

    Employee updateEmployee(Integer empNo, Employee employee);

    void deleteEmployee(Integer empNo);

    List<Employee> findByNamePrefix(String letter);

    List<Employee> findWithMinimumExperience(int years);

    List<Employee> findByMinimumSalary(BigDecimal minSalary);
}
