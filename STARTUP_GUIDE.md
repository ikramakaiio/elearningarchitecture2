# E-Learning Platform - Startup Guide

## Prerequisites
- Java 21
- Node.js (v18 or higher)
- Maven

## Starting the Backend Services

### Option 1: Use the Batch Script (Windows)
```bash
cd c:\Users\hp\.gemini\antigravity\playground\luminescent-eagle
START_ALL.bat
```

### Option 2: Start Services Manually

**Terminal 1 - User Service (Port 8086)**
```bash
cd User-service
mvn spring-boot:run
```

**Terminal 2 - Cours Service (Port 8088)**
```bash
cd Cours-service
mvn spring-boot:run
```

**Terminal 3 - Inscription Service (Port 8087)**
```bash
cd Inscription-service
mvn spring-boot:run
```

Wait for all services to start (look for "Started [ServiceName]Application" in each terminal).

## Starting the React Frontend

**Terminal 4 - React Frontend (Port 5173)**
```bash
cd frontend-react
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:5173
- **User Service API**: http://localhost:8086/api
- **Cours Service API**: http://localhost:8088/api
- **Inscription Service API**: http://localhost:8087/api

## H2 Database Consoles

- **User Service**: http://localhost:8086/h2-console
  - JDBC URL: `jdbc:h2:file:./data/users-db`
  - Username: `sa`
  - Password: (leave empty)

- **Cours Service**: http://localhost:8088/h2-console
  - JDBC URL: `jdbc:h2:file:./data/courses-db`
  - Username: `sa`
  - Password: (leave empty)

- **Inscription Service**: http://localhost:8087/h2-console
  - JDBC URL: `jdbc:h2:file:./data/inscriptions-db`
  - Username: `sa`
  - Password: (leave empty)

## Testing the Application

### 1. Create a Student Account
1. Go to http://localhost:5173
2. Click "Sign Up"
3. Select "Student"
4. Fill in the form:
   - First Name: John
   - Last Name: Doe
   - Email: john.doe@example.com
   - Phone: +1234567890
5. Click "Sign Up"

### 2. Create a Teacher Account
1. Logout
2. Click "Sign Up"
3. Select "Teacher"
4. Fill in the form:
   - First Name: Jane
   - Last Name: Smith
   - Email: jane.smith@example.com
   - Phone: +0987654321
5. Click "Sign Up"

### 3. Teacher: Create a Course
1. Login as teacher (jane.smith@example.com)
2. Click "Create Course"
3. Fill in:
   - Title: Introduction to React
   - Description: Learn React from scratch
   - Duration: 10 hours
   - YouTube URL: https://www.youtube.com/watch?v=SqcY0GlETPk (optional)
4. Click "Create Course"

### 4. Student: Enroll in Course
1. Logout and login as student (john.doe@example.com)
2. Click "Browse Courses"
3. Find the course and click "Enroll Now"
4. Go to "My Courses" to see your enrolled course

### 5. Download Certificate
1. In "My Courses", courses with 100% progress will have a "Download Certificate" button
2. Click to download the PDF certificate

## Features Implemented

✅ **Authentication**
- Student and teacher signup/login
- Role-based access control

✅ **Student Features**
- Browse all available courses
- Enroll in courses
- Track course progress
- Download PDF certificates

✅ **Teacher Features**
- Create new courses
- Edit course details
- Delete courses
- View enrolled students
- Add YouTube video URLs

✅ **Backend Features**
- YouTube video URL extraction
- PDF certificate generation with iText7
- FeignClient for inter-service communication
- H2 database with file persistence
- RESTful APIs with CORS enabled

## Troubleshooting

**Backend services won't start:**
- Ensure ports 8086, 8087, 8088 are not in use
- Check Java 21 is installed: `java -version`
- Clean and rebuild: `mvn clean install`

**Frontend won't start:**
- Ensure Node.js is installed: `node -v`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Check port 5173 is available

**Certificate download fails:**
- Ensure iText7 dependency is in User-service pom.xml
- Check backend logs for errors
- Verify student has completed the course (100% progress)

**CORS errors:**
- Verify @CrossOrigin(origins = "*") is present in all controllers
- Clear browser cache
- Try a different browser
