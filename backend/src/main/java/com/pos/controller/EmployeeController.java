package com.pos.controller;

import com.pos.model.Employee;
import com.pos.repository.EmployeeRepository;
import com.pos.security.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {
    @Autowired
    private EmployeeRepository employeeRepository;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees(HttpServletRequest request) {
        // Check if user is admin (simplified - in production, use proper authorization)
        try {
            String token = request.getHeader("Authorization").substring(7);
            Long employeeId = jwtUtil.getEmployeeIdFromToken(token);
            
            // Get employee and check position
            Employee currentEmployee = employeeRepository.findById(employeeId).orElse(null);
            if (currentEmployee != null && currentEmployee.getPosition() == Employee.Position.Admin) {
                List<Employee> employees = employeeRepository.findAll();
                return ResponseEntity.ok(employees);
            } else {
                return ResponseEntity.status(403).build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(401).build();
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployee(@PathVariable Long id) {
        return employeeRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}

