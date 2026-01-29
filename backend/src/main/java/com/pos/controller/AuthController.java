package com.pos.controller;

import com.pos.dto.LoginRequest;
import com.pos.dto.LoginResponse;
import com.pos.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    @Autowired
    private AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        try {
            AuthService.LoginResponse result = authService.authenticate(
                request.getUsername(), request.getPassword());
            
            LoginResponse response = new LoginResponse();
            response.setSuccess(result.isSuccess());
            response.setToken(result.getToken());
            response.setEmployeeId(result.getEmployeeId());
            response.setPosition(result.getPosition());
            response.setMessage(result.getMessage());
            
            if (result.isSuccess()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(401).body(response);
            }
        } catch (Exception e) {
            LoginResponse response = new LoginResponse();
            response.setSuccess(false);
            response.setMessage("Authentication failed");
            return ResponseEntity.status(401).body(response);
        }
    }
}

