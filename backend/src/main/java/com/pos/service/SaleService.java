package com.pos.service;

import com.pos.model.*;
import com.pos.repository.*;
import com.pos.dto.SaleRequest;
import com.pos.dto.SaleResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class SaleService {
    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private ItemRepository itemRepository;
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    @Autowired
    private TaxCalculator taxCalculator;
    
    @Autowired
    private DiscountService discountService;
    
    public SaleResponse processSale(SaleRequest request, Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
            .orElseThrow(() -> new RuntimeException("Employee not found"));
        
        Transaction transaction = new Transaction();
        transaction.setEmployee(employee);
        transaction.setTransactionType(Transaction.TransactionType.Sale);
        transaction.setStatus(Transaction.TransactionStatus.Completed);
        transaction.setTransactionDate(LocalDateTime.now());
        
        List<TransactionItem> transactionItems = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        
        for (SaleRequest.ItemRequest itemRequest : request.getItems()) {
            Item item = itemRepository.findById(itemRequest.getItemId())
                .orElseThrow(() -> new RuntimeException("Item not found: " + itemRequest.getItemId()));
            
            if (item.getQuantity() < itemRequest.getQuantity()) {
                throw new RuntimeException("Insufficient inventory for item: " + item.getName());
            }
            
            TransactionItem transactionItem = new TransactionItem();
            transactionItem.setTransaction(transaction);
            transactionItem.setItem(item);
            transactionItem.setQuantity(itemRequest.getQuantity());
            transactionItem.setUnitPrice(item.getPrice());
            transactionItem.setSubtotal(item.getPrice()
                .multiply(BigDecimal.valueOf(itemRequest.getQuantity())));
            
            transactionItems.add(transactionItem);
            subtotal = subtotal.add(transactionItem.getSubtotal());
            
            item.setQuantity(item.getQuantity() - itemRequest.getQuantity());
            itemRepository.save(item);
        }
        
        BigDecimal originalSubtotal = subtotal;
        BigDecimal discount = BigDecimal.ZERO;
        if (request.getCouponCode() != null && !request.getCouponCode().isEmpty()) {
            DiscountService.DiscountResult result = discountService.applyCoupon(
                request.getCouponCode(), subtotal);
            if (result.isValid()) {
                discount = originalSubtotal.subtract(result.getNewTotal());
                subtotal = result.getNewTotal();
            }
        }
        
        BigDecimal tax = taxCalculator.calculateTax(subtotal);
        BigDecimal total = subtotal.add(tax);
        
        transaction.setSubtotal(originalSubtotal);
        transaction.setDiscount(discount);
        transaction.setTaxRate(taxCalculator.getTaxRate());
        transaction.setTotal(total);
        transaction.setTransactionItems(transactionItems);
        
        Transaction savedTransaction = transactionRepository.save(transaction);
        
        SaleResponse response = new SaleResponse();
        response.setTransactionId(savedTransaction.getTransactionId());
        response.setSubtotal(subtotal);
        response.setDiscount(discount);
        response.setTax(tax);
        response.setTotal(total);
        response.setTransactionDate(savedTransaction.getTransactionDate());
        
        return response;
    }
    
    public Optional<SaleResponse> getSaleById(Long id) {
        return transactionRepository.findById(id)
            .map(this::convertToResponse);
    }
    
    public List<SaleResponse> getAllSales(String startDate, String endDate) {
        List<Transaction> transactions = transactionRepository
            .findByTransactionType(Transaction.TransactionType.Sale);
        
        return transactions.stream()
            .map(this::convertToResponse)
            .toList();
    }
    
    private SaleResponse convertToResponse(Transaction transaction) {
        SaleResponse response = new SaleResponse();
        response.setTransactionId(transaction.getTransactionId());
        BigDecimal subtotalAfterDiscount = transaction.getSubtotal().subtract(transaction.getDiscount());
        response.setSubtotal(subtotalAfterDiscount);
        response.setDiscount(transaction.getDiscount());
        response.setTax(transaction.getTotal().subtract(subtotalAfterDiscount));
        response.setTotal(transaction.getTotal());
        response.setTransactionDate(transaction.getTransactionDate());
        return response;
    }
}

