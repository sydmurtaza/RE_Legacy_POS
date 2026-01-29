package com.pos.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class TaxCalculator {
    private BigDecimal taxRate;
    
    @Value("${app.tax.default-rate:1.06}")
    public void setTaxRate(BigDecimal taxRate) {
        this.taxRate = taxRate;
    }
    
    public BigDecimal calculateTax(BigDecimal subtotal) {
        return subtotal.multiply(taxRate.subtract(BigDecimal.ONE))
            .setScale(2, RoundingMode.HALF_UP);
    }
    
    public BigDecimal calculateTotalWithTax(BigDecimal subtotal) {
        return subtotal.multiply(taxRate)
            .setScale(2, RoundingMode.HALF_UP);
    }
    
    public BigDecimal getTaxRate() {
        return taxRate;
    }
    
    public void setTaxRateByState(String state) {
        switch (state.toUpperCase()) {
            case "PA":
                this.taxRate = new BigDecimal("1.06");
                break;
            case "NJ":
                this.taxRate = new BigDecimal("1.07");
                break;
            case "NY":
                this.taxRate = new BigDecimal("1.04");
                break;
            default:
                this.taxRate = new BigDecimal("1.06");
        }
    }
}

