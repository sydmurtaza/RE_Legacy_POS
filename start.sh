#!/bin/bash

# POS System Startup Script
# This script starts the database, backend, and frontend services

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Project directories
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$SCRIPT_DIR/backend"
FRONTEND_DIR="$SCRIPT_DIR/frontend"
LOG_DIR="$SCRIPT_DIR/logs"

# Create logs directory
mkdir -p "$LOG_DIR"

# Function to print colored messages
print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a port is in use
check_port() {
    lsof -ti:$1 > /dev/null 2>&1
}

# Function to kill process on port
kill_port() {
    local port=$1
    if check_port $port; then
        print_warning "Port $port is already in use. Killing existing process..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
}

# Function to check PostgreSQL
check_database() {
    print_message "Checking PostgreSQL database..."
    
    if ! command -v psql &> /dev/null; then
        print_error "PostgreSQL (psql) is not installed or not in PATH"
        exit 1
    fi
    
    if ! pg_isready -q 2>/dev/null; then
        print_error "PostgreSQL server is not running"
        print_message "Please start PostgreSQL and try again"
        exit 1
    fi
    
    # Check if database exists
    if psql -d pos_system -c "SELECT 1;" > /dev/null 2>&1; then
        print_success "Database 'pos_system' is accessible"
    else
        print_warning "Database 'pos_system' might not exist or is not accessible"
        print_message "You may need to create it: createdb pos_system"
    fi
}

# Function to start backend
start_backend() {
    print_message "Starting Spring Boot backend..."
    
    cd "$BACKEND_DIR"
    
    # Kill existing process on port 8080
    kill_port 8080
    
    # Check if Maven is installed
    if ! command -v mvn &> /dev/null; then
        print_error "Maven (mvn) is not installed or not in PATH"
        exit 1
    fi
    
    # Start backend in background
    print_message "Building and starting backend (this may take a minute)..."
    nohup mvn spring-boot:run > "$LOG_DIR/backend.log" 2>&1 &
    BACKEND_PID=$!
    echo $BACKEND_PID > "$LOG_DIR/backend.pid"
    
    # Wait for backend to start
    print_message "Waiting for backend to start on port 8080..."
    local max_attempts=60
    local attempt=0
    
    while [ $attempt -lt $max_attempts ]; do
        if curl -s http://localhost:8080/actuator/health > /dev/null 2>&1 || \
           curl -s http://localhost:8080/api/auth/login > /dev/null 2>&1; then
            print_success "Backend is running on http://localhost:8080"
            return 0
        fi
        attempt=$((attempt + 1))
        sleep 2
    done
    
    print_error "Backend failed to start within expected time"
    print_message "Check logs at $LOG_DIR/backend.log"
    return 1
}

# Function to start frontend
start_frontend() {
    print_message "Starting React frontend..."
    
    cd "$FRONTEND_DIR"
    
    # Kill existing process on port 3000
    kill_port 3000
    
    # Check if Node.js is installed
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed or not in PATH"
        exit 1
    fi
    
    # Check if npm is installed
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed or not in PATH"
        exit 1
    fi
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        print_message "Installing frontend dependencies (this may take a few minutes)..."
        npm install
    fi
    
    # Start frontend in background
    print_message "Starting frontend development server..."
    nohup npm start > "$LOG_DIR/frontend.log" 2>&1 &
    FRONTEND_PID=$!
    echo $FRONTEND_PID > "$LOG_DIR/frontend.pid"
    
    # Wait for frontend to start
    print_message "Waiting for frontend to start on port 3000..."
    local max_attempts=60
    local attempt=0
    
    while [ $attempt -lt $max_attempts ]; do
        if curl -s http://localhost:3000 > /dev/null 2>&1; then
            print_success "Frontend is running on http://localhost:3000"
            return 0
        fi
        attempt=$((attempt + 1))
        sleep 2
    done
    
    print_error "Frontend failed to start within expected time"
    print_message "Check logs at $LOG_DIR/frontend.log"
    return 1
}

# Function to stop all services
stop_services() {
    print_message "Stopping all services..."
    
    if [ -f "$LOG_DIR/backend.pid" ]; then
        BACKEND_PID=$(cat "$LOG_DIR/backend.pid")
        if kill -0 $BACKEND_PID 2>/dev/null; then
            kill $BACKEND_PID 2>/dev/null || true
            print_success "Backend stopped"
        fi
        rm -f "$LOG_DIR/backend.pid"
    fi
    
    if [ -f "$LOG_DIR/frontend.pid" ]; then
        FRONTEND_PID=$(cat "$LOG_DIR/frontend.pid")
        if kill -0 $FRONTEND_PID 2>/dev/null; then
            kill $FRONTEND_PID 2>/dev/null || true
            print_success "Frontend stopped"
        fi
        rm -f "$LOG_DIR/frontend.pid"
    fi
    
    # Kill any remaining processes on ports
    kill_port 8080
    kill_port 3000
    
    print_success "All services stopped"
}

# Function to show status
show_status() {
    echo ""
    print_message "Service Status:"
    echo ""
    
    if check_port 8080; then
        print_success "Backend: Running on http://localhost:8080"
    else
        print_error "Backend: Not running"
    fi
    
    if check_port 3000; then
        print_success "Frontend: Running on http://localhost:3000"
    else
        print_error "Frontend: Not running"
    fi
    
    if pg_isready -q 2>/dev/null; then
        print_success "Database: PostgreSQL is running"
    else
        print_error "Database: PostgreSQL is not running"
    fi
    echo ""
}

# Trap Ctrl+C and stop services
trap 'echo ""; print_warning "Interrupted. Stopping services..."; stop_services; exit 1' INT TERM

# Main execution
main() {
    echo ""
    echo "=========================================="
    echo "  POS System Startup Script"
    echo "=========================================="
    echo ""
    
    # Check for command line arguments
    if [ "$1" == "stop" ]; then
        stop_services
        exit 0
    elif [ "$1" == "status" ]; then
        show_status
        exit 0
    elif [ "$1" == "restart" ]; then
        stop_services
        sleep 2
    fi
    
    # Check database
    check_database
    
    # Start backend
    if ! start_backend; then
        print_error "Failed to start backend"
        exit 1
    fi
    
    # Wait a bit before starting frontend
    sleep 3
    
    # Start frontend
    if ! start_frontend; then
        print_error "Failed to start frontend"
        stop_services
        exit 1
    fi
    
    # Show final status
    echo ""
    echo "=========================================="
    print_success "All services started successfully!"
    echo "=========================================="
    echo ""
    show_status
    echo ""
    print_message "Access the application at: http://localhost:3000"
    print_message "Backend API: http://localhost:8080"
    echo ""
    print_message "Logs are available in: $LOG_DIR/"
    print_message "Backend logs: $LOG_DIR/backend.log"
    print_message "Frontend logs: $LOG_DIR/frontend.log"
    echo ""
    print_warning "Press Ctrl+C to stop all services"
    echo ""
    
    # Keep script running
    wait
}

# Run main function
main "$@"

