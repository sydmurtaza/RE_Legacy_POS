#!/bin/bash

# POS System Stop Script
# This script stops all running services

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_DIR="$SCRIPT_DIR/logs"

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

check_port() {
    lsof -ti:$1 > /dev/null 2>&1
}

kill_port() {
    local port=$1
    if check_port $port; then
        print_warning "Stopping process on port $port..."
        lsof -ti:$port | xargs kill -9 2>/dev/null || true
        sleep 1
    fi
}

echo ""
echo "=========================================="
echo "  Stopping POS System Services"
echo "=========================================="
echo ""

print_message "Stopping backend..."
if [ -f "$LOG_DIR/backend.pid" ]; then
    BACKEND_PID=$(cat "$LOG_DIR/backend.pid")
    if kill -0 $BACKEND_PID 2>/dev/null; then
        kill $BACKEND_PID 2>/dev/null || true
        print_success "Backend stopped"
    fi
    rm -f "$LOG_DIR/backend.pid"
fi
kill_port 8080

print_message "Stopping frontend..."
if [ -f "$LOG_DIR/frontend.pid" ]; then
    FRONTEND_PID=$(cat "$LOG_DIR/frontend.pid")
    if kill -0 $FRONTEND_PID 2>/dev/null; then
        kill $FRONTEND_PID 2>/dev/null || true
        print_success "Frontend stopped"
    fi
    rm -f "$LOG_DIR/frontend.pid"
fi
kill_port 3000

echo ""
print_success "All services stopped successfully!"
echo ""

