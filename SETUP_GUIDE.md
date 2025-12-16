# Complete Setup Guide - Blog Application (Login & Register)

This guide will help you set up and run both the backend (Spring Boot) and frontend (Angular) of your blog application.

---

## 🏗️ Project Structure

```
01-blog/
├── backend/                 # Spring Boot backend
│   └── src/main/java/com/ahmed/blog/
│       ├── controller/      # REST API endpoints
│       ├── dto/            # Data Transfer Objects
│       ├── entity/         # JPA entities
│       ├── repository/     # Database repositories
│       ├── security/       # Security & JWT configuration
│       └── service/        # Business logic
│
└── frontend/               # Angular frontend
    └── src/app/
        ├── components/     # UI components (login, register, dashboard)
        ├── models/         # TypeScript models
        └── services/       # HTTP services
```

---

## 📋 Prerequisites

### Backend:
- Java 17 or higher
- Maven
- PostgreSQL/MySQL (or H2 for testing)

### Frontend:
- Node.js v18 or higher
- npm (comes with Node.js)

---

## 🚀 Backend Setup

### Step 1: Configure Database

Edit `backend/src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/blogdb
spring.datasource.username=your_username
spring.datasource.password=your_password

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# JWT Configuration
jwt.secret=yourSecretKeyHereMakeItLongAndSecure
jwt.expiration=86400000

# Server Configuration
server.port=8080
```

### Step 2: Build and Run Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Step 3: Verify Backend is Running

Test the endpoints using curl or Postman:

```bash
# Register a user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

Expected response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 🎨 Frontend Setup

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

### Step 2: Run Frontend

```bash
npm start
```

The frontend will start on `http://localhost:4200`

### Step 3: Access the Application

Open your browser and navigate to:
- **Login**: `http://localhost:4200/login`
- **Register**: `http://localhost:4200/register`

---

## 🧪 Testing the Application

### 1. Register a New User

1. Go to `http://localhost:4200/register`
2. Fill in the form:
   - **Username**: johndoe
   - **Email**: john@example.com
   - **Password**: password123
   - **Confirm Password**: password123
3. Click **Register**
4. You should see a success message and be redirected to login

### 2. Login

1. Go to `http://localhost:4200/login`
2. Enter credentials:
   - **Email**: john@example.com
   - **Password**: password123
3. Click **Login**
4. You should be redirected to the dashboard with your JWT token displayed

### 3. Check Database

Verify the user was created in your database:

```sql
SELECT * FROM users;
```

You should see:
- User with hashed password (BCrypt)
- Default role: `ROLE_USER`

---

## 🔐 Security Features Implemented

### Backend:
✅ JWT Token Authentication  
✅ Password Encryption (BCrypt)  
✅ CORS Configuration (allows Angular frontend)  
✅ Stateless Session Management  
✅ Public endpoints for register/login  
✅ Protected endpoints for authenticated users  

### Frontend:
✅ Form Validation (email format, password length)  
✅ Password Confirmation  
✅ Token Storage (localStorage)  
✅ Protected Routes (dashboard requires authentication)  
✅ Error Handling & User Feedback  

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

### Request/Response Examples

**Register:**
```json
// Request
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}

// Response
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Login:**
```json
// Request
{
  "email": "john@example.com",
  "password": "password123"
}

// Response
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## ⚠️ Troubleshooting

### Backend Issues

**Problem**: Port 8080 already in use  
**Solution**: Change port in `application.properties`:
```properties
server.port=8081
```
And update frontend `auth.service.ts` to use new port.

**Problem**: Database connection failed  
**Solution**: Verify database is running and credentials are correct.

**Problem**: JWT errors  
**Solution**: Ensure `jwt.secret` is set in `application.properties`.

### Frontend Issues

**Problem**: CORS errors  
**Solution**: 
- Verify backend is running
- Check CORS configuration in `SecurityConfig.java`
- Ensure frontend URL (`http://localhost:4200`) is in allowed origins

**Problem**: Port 4200 already in use  
**Solution**: Run on different port:
```bash
ng serve --port 4201
```

**Problem**: Module not found  
**Solution**: Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🔄 Development Workflow

1. **Start Backend**: `cd backend && mvn spring-boot:run`
2. **Start Frontend**: `cd frontend && npm start`
3. **Open Browser**: `http://localhost:4200`
4. **Test Features**: Register → Login → Dashboard

---

## 📝 Next Steps

Consider implementing:
- [ ] Email verification
- [ ] Password reset functionality
- [ ] User profile management
- [ ] Refresh token mechanism
- [ ] Role-based access control
- [ ] Input validation annotations on backend
- [ ] Better error messages
- [ ] Loading spinners
- [ ] Remember me functionality

---

## 🆘 Need Help?

If you encounter any issues:
1. Check that both backend and frontend are running
2. Verify database is accessible
3. Check browser console for errors
4. Check backend logs for exceptions
5. Ensure all dependencies are installed

---

## ✨ Features Summary

✅ User Registration with validation  
✅ User Login with JWT authentication  
✅ Secure password hashing  
✅ Token-based authentication  
✅ Beautiful responsive UI  
✅ Protected routes  
✅ Error handling  
✅ CORS configured  
✅ TypeScript models  
✅ RESTful API  

**Your authentication system is now ready to use!** 🎉

