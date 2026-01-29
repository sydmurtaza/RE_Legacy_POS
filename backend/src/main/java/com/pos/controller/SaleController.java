package com.pos.controller;

import com.pos.dto.SaleRequest;
import com.pos.dto.SaleResponse;
import com.pos.security.JwtUtil;
import com.pos.service.SaleService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sales")
@CrossOrigin(origins = "http://localhost:3000")
public class SaleController {
    @Autowired
    private SaleService saleService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping
    public ResponseEntity<SaleResponse> createSale(
            @Valid @RequestBody SaleRequest request,
            HttpServletRequest httpRequest) {
        try {
            String token = httpRequest.getHeader("Authorization").substring(7);
            Long employeeId = jwtUtil.getEmployeeIdFromToken(token);
            
            SaleResponse response = saleService.processSale(request, employeeId);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<SaleResponse> getSale(@PathVariable Long id) {
        return saleService.getSaleById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping
    public ResponseEntity<List<SaleResponse>> getAllSales(
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate) {
        List<SaleResponse> sales = saleService.getAllSales(startDate, endDate);
        return ResponseEntity.ok(sales);
    }
}

