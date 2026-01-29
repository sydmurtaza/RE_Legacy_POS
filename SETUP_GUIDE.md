# Complete Setup Guide - POS Web Application

## ⚡ Quick Setup (5 Minutes)

### Step 1: Database Setup
```bash
# Create database
createdb pos_system

# Or using psql:
psql -U postgres
CREATE DATABASE pos_system;
\q

# Run schema
psql -U postgres -d pos_system -f database/schema.sql

# Add seed data
psql -U postgres -d pos_system -f database/seed_data.sql
```

### Step 2: Configure Backend
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_postgres_username
spring.datasource.password=your_postgres_password
```

### Step 3: Run Backend
```bash
cd backend
mvn spring-boot:run
```
✅ Backend running on http://localhost:8080

### Step 4: Run Frontend
```bash
cd frontend
npm install
npm start
```
✅ Frontend running on http://localhost:3000

### Step 5: Login
- Open http://localhost:3000
- Username: `admin`
- Password: `admin123`

---

## 📦 What's Included

This is a **complete, working web application** with:

✅ **Backend (Spring Boot)**
- REST API with JWT authentication
- PostgreSQL integration
- Business logic services
- Repository pattern implementation

✅ **Frontend (React)**
- Modern UI components
- Authentication flow
- Sale/Transaction interface
- Admin panel

✅ **Database**
- Normalized schema
- Sample data
- Migration scripts

✅ **Documentation**
- Complete README
- Setup instructions
- API documentation

---

## 🔧 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
pg_isready

# Test connection
psql -U postgres -d pos_system -c "SELECT 1;"
```

### Port Already in Use
```bash
# Kill process on port 8080 (backend)
lsof -ti:8080 | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
```

### Maven Build Fails
```bash
# Clean and rebuild
cd backend
mvn clean install
```

### npm install Fails
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 Next Steps

1. **Customize**: Edit configuration files for your environment
2. **Extend**: Add new features using the existing architecture
3. **Deploy**: Build and deploy to production server

---

## 📚 Architecture

- **Backend**: Spring Boot 3.x, Spring Data JPA, Spring Security
- **Frontend**: React 18, React Router, Axios
- **Database**: PostgreSQL 14+
- **Authentication**: JWT tokens
- **Patterns**: MVC, Repository, Service Layer

---

**Ready to run!** Follow the Quick Setup steps above.

