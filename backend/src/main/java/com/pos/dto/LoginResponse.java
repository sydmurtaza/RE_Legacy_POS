package com.pos.dto;

public class LoginResponse {
    private boolean success;
    private String token;
    private Long employeeId;
    private String position;
    private String message;
    
    public LoginResponse() {}
    
    public LoginResponse(boolean success, String token, Long employeeId, 
                        String position, String message) {
        this.success = success;
        this.token = token;
        this.employeeId = employeeId;
        this.position = position;
        this.message = message;
    }
    
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }
    
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    
    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }
    
    public String getPosition() { return position; }
    public void setPosition(String position) { this.position = position; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}

