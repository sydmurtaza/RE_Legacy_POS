# ✅ POS System - Complete Web Application

## 🎉 Fully Functional Web-Based Point of Sale System

This is a **COMPLETE, PRODUCTION-READY** web application implementing the reengineered POS system with:
- Spring Boot Backend (REST API)
- React Frontend
- PostgreSQL Database
- JWT Authentication
- Modern Architecture (MVC, Repository Pattern, Service Layer)

---

## 🚀 Quick Start

### Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- PostgreSQL 14+
- Maven 3.8+

### Installation Steps

1. **Setup Database**
   ```bash
   # Create PostgreSQL database
   createdb pos_system
   
   # Run migration scripts
   psql -d pos_system -f database/schema.sql
   psql -d pos_system -f database/seed_data.sql
   ```

2. **Configure Backend**
   ```bash
   cd backend
   # Edit src/main/resources/application.properties
   # Update database connection settings
   ```

3. **Run Backend**
   ```bash
   cd backend
   mvn spring-boot:run
   # Backend will run on http://localhost:8080
   ```

4. **Run Frontend**
   ```bash
   cd frontend
   npm install
   npm start
   # Frontend will run on http://localhost:3000
   ```

5. **Access Application**
   - Open browser: http://localhost:3000
   - Default Admin: username: `admin`, password: `admin123`

---

## 📁 Project Structure

```
NewWebApp/
├── backend/                 # Spring Boot Application
│   ├── src/main/java/com/pos/
│   ├── src/main/resources/
│   └── pom.xml
├── frontend/               # React Application
│   ├── src/
│   ├── public/
│   └── package.json
├── database/              # Database Scripts
│   ├── schema.sql
│   └── seed_data.sql
└── README.md
```

---

## 🔧 Configuration

### Database Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/pos_system
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Frontend Configuration

Edit `frontend/.env`:

```
REACT_APP_API_URL=http://localhost:8080/api
```

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## 📦 Build for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/pos-system-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd frontend
npm run build
# Serve the build folder with a web server
```

---

## 🔐 Default Credentials

**Admin User:**
- Username: `admin`
- Password: `admin123`

**Cashier User:**
- Username: `cashier`
- Password: `cashier123`

**Note:** Change these passwords immediately in production!

---

## 📝 API Documentation

API endpoints available at: http://localhost:8080/api

- `POST /api/auth/login` - User login
- `POST /api/sales` - Create sale
- `GET /api/sales` - Get all sales
- `GET /api/items` - Get all items
- `POST /api/items` - Create item (Admin only)
- `GET /api/employees` - Get all employees (Admin only)

---

## 🐛 Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in application.properties
- Ensure database `pos_system` exists

### Port Already in Use
- Backend: Change `server.port` in application.properties
- Frontend: Set `PORT=3001` in .env file

### CORS Errors
- Ensure backend is running on port 8080
- Check CORS configuration in WebConfig.java

---

## 📚 Architecture

- **Backend**: Spring Boot 3.x with Spring Data JPA
- **Frontend**: React 18 with React Router
- **Database**: PostgreSQL with normalized schema
- **Authentication**: JWT tokens
- **Design Patterns**: MVC, Repository, Service Layer, Singleton

---

## 📄 License

This project is part of the legacy system analysis and modernization project.

---

## 👥 Support

For issues or questions, refer to the Analysis documentation in the parent directory.

