# 🚀 Quick Start Guide

## Starting the Application

### Option 1: Using the Startup Script (Recommended)

Simply run:

```bash
./start.sh
```

This will:
- ✅ Check PostgreSQL database connection
- ✅ Start the Spring Boot backend on port 8080
- ✅ Start the React frontend on port 3000
- ✅ Show status of all services

### Option 2: Manual Start

If you prefer to start services manually:

**1. Start Backend:**
```bash
cd backend
mvn spring-boot:run
```

**2. Start Frontend (in a new terminal):**
```bash
cd frontend
npm install  # First time only
npm start
```

## Stopping the Application

### Using the Stop Script:
```bash
./stop.sh
```

### Or use the start script with stop command:
```bash
./start.sh stop
```

## Checking Status

To check if services are running:
```bash
./start.sh status
```

## Script Commands

- `./start.sh` - Start all services
- `./start.sh stop` - Stop all services
- `./start.sh restart` - Restart all services
- `./start.sh status` - Show service status

## Logs

All logs are saved in the `logs/` directory:
- `logs/backend.log` - Backend Spring Boot logs
- `logs/frontend.log` - Frontend React logs

## Troubleshooting

### Port Already in Use
If you get "port already in use" errors, the script will automatically kill existing processes. If that doesn't work:

```bash
# Kill backend on port 8080
lsof -ti:8080 | xargs kill -9

# Kill frontend on port 3000
lsof -ti:3000 | xargs kill -9
```

### Database Not Running
Make sure PostgreSQL is running:
```bash
# Check if PostgreSQL is running
pg_isready

# Start PostgreSQL (macOS with Homebrew)
brew services start postgresql

# Or start manually
pg_ctl -D /usr/local/var/postgres start
```

### Backend Fails to Start
- Check Java is installed: `java -version`
- Check Maven is installed: `mvn -version`
- Check database connection in `backend/src/main/resources/application.properties`
- View logs: `tail -f logs/backend.log`

### Frontend Fails to Start
- Check Node.js is installed: `node -version`
- Check npm is installed: `npm -version`
- Install dependencies: `cd frontend && npm install`
- View logs: `tail -f logs/frontend.log`

## Access Points

Once started:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Docs**: http://localhost:8080/api

## Default Login Credentials

- **Admin**: `admin` / `admin123`
- **Cashier**: `cashier` / `cashier123`

## Notes

- The script will automatically install frontend dependencies if `node_modules` doesn't exist
- Backend compilation may take 1-2 minutes on first run
- Frontend may take 30-60 seconds to compile and start
- All services run in the background and logs are saved to the `logs/` directory

