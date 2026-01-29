package com.pos.service;

import com.pos.model.Coupon;
import com.pos.repository.CouponRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.Optional;

@Service
public class DiscountService {
    @Autowired
    private CouponRepository couponRepository;
    
    @Value("${app.discount.coupon-rate:0.90}")
    private BigDecimal defaultDiscountRate;
    
    public DiscountResult applyCoupon(String couponCode, BigDecimal currentTotal) {
        if (couponCode == null || couponCode.trim().isEmpty()) {
            return new DiscountResult(false, currentTotal, "Coupon code is required");
        }
        
        Optional<Coupon> couponOpt = couponRepository.findValidCoupon(
            couponCode.trim(), LocalDate.now()
        );
        
        if (couponOpt.isEmpty()) {
            return new DiscountResult(false, currentTotal, "Invalid or expired coupon code");
        }
        
        Coupon coupon = couponOpt.get();
        BigDecimal discountPercent = coupon.getDiscountPercent();
        BigDecimal discountAmount = currentTotal.multiply(discountPercent)
            .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
        BigDecimal discountedTotal = currentTotal.subtract(discountAmount);
        
        return new DiscountResult(true, discountedTotal, 
            "Coupon applied: $" + discountAmount + " discount");
    }
    
    public static class DiscountResult {
        private boolean valid;
        private BigDecimal newTotal;
        private String message;
        
        public DiscountResult(boolean valid, BigDecimal newTotal, String message) {
            this.valid = valid;
            this.newTotal = newTotal;
            this.message = message;
        }
        
        public boolean isValid() { return valid; }
        public BigDecimal getNewTotal() { return newTotal; }
        public String getMessage() { return message; }
    }
}

