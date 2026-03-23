# Testing Guide - LMS System

## Quick Test with Sample Data

### 1. Seed Database with Test Data
```bash
cd backend
npm run seed
```

This creates:
- **Admin**: admin@lms.com / admin123
- **Instructor**: instructor@lms.com / instructor123
- **Student**: student@lms.com / student123
- 3 sample courses with lessons and quizzes

### 2. Login and Test Features

#### Test as Student (student@lms.com / student123)
1. ✅ Browse available courses
2. ✅ Enroll in "Introduction to Web Development"
3. ✅ Watch video lessons
4. ✅ Mark lessons as complete
5. ✅ Take the quiz
6. ✅ View progress percentage
7. ✅ Check "My Progress" tab

#### Test as Instructor (instructor@lms.com / instructor123)
1. ✅ View "My Courses" dashboard
2. ✅ Create a new course
3. ✅ Add video lessons to course
4. ✅ Create a quiz for the course
5. ✅ Publish/unpublish courses
6. ✅ View enrolled students count

#### Test as Admin (admin@lms.com / admin123)
1. ✅ View system statistics
2. ✅ Manage users (change roles)
3. ✅ View all courses
4. ✅ Delete users
5. ✅ Monitor platform activity

## Manual Testing Checklist

### Authentication Tests
- [ ] Register new user with student role
- [ ] Register new user with instructor role
- [ ] Login with valid credentials
- [ ] Login with invalid credentials (should fail)
- [ ] Logout functionality
- [ ] Token persistence (refresh page while logged in)
- [ ] Protected routes (try accessing /admin without login)

### Student Features
- [ ] View all published courses
- [ ] Enroll in a course
- [ ] Cannot enroll in same course twice
- [ ] View enrolled courses in "My Progress"
- [ ] Watch video lessons
- [ ] Mark lesson as complete
- [ ] Progress percentage updates correctly
- [ ] Take quiz
- [ ] View quiz results
- [ ] Quiz score is saved in progress

### Instructor Features
- [ ] Create new course
- [ ] View only own courses
- [ ] Add lessons to course
- [ ] Lessons appear in correct order
- [ ] Create quiz with multiple questions
- [ ] Publish course (makes it visible to students)
- [ ] Unpublish course (hides from students)
- [ ] View number of enrolled students
- [ ] Cannot see other instructors' courses

### Admin Features
- [ ] View total users count
- [ ] View total courses count
- [ ] View students and instructors count
- [ ] Change user role (student → instructor)
- [ ] Change user role (instructor → admin)
- [ ] Delete user
- [ ] View all courses (including unpublished)
- [ ] View course instructors
- [ ] View enrolled students per course

### UI/UX Tests
- [ ] Responsive design on mobile
- [ ] Responsive design on tablet
- [ ] Responsive design on desktop
- [ ] Navigation works correctly
- [ ] Buttons have hover effects
- [ ] Forms validate input
- [ ] Error messages display correctly
- [ ] Success messages display correctly
- [ ] Loading states (if applicable)
- [ ] Modal opens and closes correctly

### API Tests (Using Postman/Thunder Client)

#### Authentication Endpoints
```
POST http://localhost:5000/api/auth/register
Body: {
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123",
  "role": "student"
}
Expected: 201, returns token and user
```

```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "test@example.com",
  "password": "test123"
}
Expected: 200, returns token and user
```

```
GET http://localhost:5000/api/auth/me
Headers: Authorization: Bearer {token}
Expected: 200, returns user data
```

#### Course Endpoints
```
GET http://localhost:5000/api/courses
Expected: 200, returns published courses
```

```
GET http://localhost:5000/api/courses/:id
Expected: 200, returns course with lessons and quizzes
```

```
POST http://localhost:5000/api/courses
Headers: Authorization: Bearer {instructor_token}
Body: {
  "title": "Test Course",
  "description": "Test Description",
  "category": "Test",
  "level": "beginner"
}
Expected: 201, returns created course
```

```
POST http://localhost:5000/api/courses/:id/enroll
Headers: Authorization: Bearer {student_token}
Expected: 200, enrollment successful
```

#### Lesson Endpoints
```
POST http://localhost:5000/api/lessons
Headers: Authorization: Bearer {instructor_token}
Body: {
  "title": "Test Lesson",
  "description": "Test Description",
  "videoUrl": "https://example.com/video.mp4",
  "duration": "10:00",
  "order": 1,
  "course": "{course_id}"
}
Expected: 201, returns created lesson
```

#### Quiz Endpoints
```
POST http://localhost:5000/api/quizzes
Headers: Authorization: Bearer {instructor_token}
Body: {
  "title": "Test Quiz",
  "course": "{course_id}",
  "questions": [
    {
      "question": "Test question?",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": 0,
      "points": 10
    }
  ],
  "passingScore": 70
}
Expected: 201, returns created quiz
```

```
POST http://localhost:5000/api/quizzes/:id/submit
Headers: Authorization: Bearer {student_token}
Body: {
  "answers": [0, 1, 2]
}
Expected: 200, returns score and pass/fail status
```

#### Progress Endpoints
```
GET http://localhost:5000/api/progress/student
Headers: Authorization: Bearer {student_token}
Expected: 200, returns all student progress
```

```
POST http://localhost:5000/api/progress/:courseId/lesson/:lessonId
Headers: Authorization: Bearer {student_token}
Expected: 200, lesson marked complete
```

#### Admin Endpoints
```
GET http://localhost:5000/api/admin/stats
Headers: Authorization: Bearer {admin_token}
Expected: 200, returns system statistics
```

```
GET http://localhost:5000/api/admin/users
Headers: Authorization: Bearer {admin_token}
Expected: 200, returns all users
```

```
PUT http://localhost:5000/api/admin/users/:id
Headers: Authorization: Bearer {admin_token}
Body: {
  "role": "instructor"
}
Expected: 200, user role updated
```

## Performance Tests

### Load Testing
- [ ] 10 concurrent users browsing courses
- [ ] 5 concurrent video streams
- [ ] Multiple quiz submissions simultaneously
- [ ] Database query performance with 100+ courses

### Security Tests
- [ ] Cannot access admin routes without admin role
- [ ] Cannot access instructor routes without instructor role
- [ ] Cannot modify other users' courses
- [ ] Cannot enroll in unpublished courses
- [ ] SQL injection attempts (should be prevented by Mongoose)
- [ ] XSS attempts (should be sanitized)
- [ ] CSRF protection

## Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

## Database Tests

### MongoDB Queries
```javascript
// Check users
db.users.find().pretty()

// Check courses
db.courses.find().pretty()

// Check progress
db.progresses.find().pretty()

// Count documents
db.users.countDocuments()
db.courses.countDocuments()

// Find specific user
db.users.findOne({ email: "student@lms.com" })

// Update user role
db.users.updateOne(
  { email: "test@example.com" },
  { $set: { role: "admin" } }
)
```

## Error Handling Tests
- [ ] Invalid login credentials
- [ ] Expired JWT token
- [ ] Missing required fields
- [ ] Invalid MongoDB ObjectId
- [ ] Duplicate email registration
- [ ] Unauthorized access attempts
- [ ] Network errors
- [ ] Database connection errors

## Edge Cases
- [ ] Empty course list
- [ ] Course with no lessons
- [ ] Course with no quizzes
- [ ] Student with no enrolled courses
- [ ] Instructor with no courses
- [ ] Quiz with 0 questions
- [ ] Very long course titles/descriptions
- [ ] Special characters in input fields

## Automated Testing (Future)

### Backend Tests (Jest/Mocha)
```javascript
// Example test structure
describe('Auth Controller', () => {
  test('should register new user', async () => {
    // Test implementation
  });
  
  test('should login user', async () => {
    // Test implementation
  });
});
```

### Frontend Tests (React Testing Library)
```javascript
// Example test structure
describe('Login Component', () => {
  test('renders login form', () => {
    // Test implementation
  });
  
  test('submits form with valid data', () => {
    // Test implementation
  });
});
```

## Test Reports

### Create Test Report Template
```
Test Date: [Date]
Tester: [Name]
Environment: [Development/Production]

Features Tested:
✅ Authentication
✅ Course Management
✅ Enrollment
✅ Progress Tracking
✅ Quiz System

Issues Found:
1. [Issue description]
2. [Issue description]

Overall Status: [Pass/Fail]
```

## Continuous Testing

### Daily Checks
- [ ] Backend server starts without errors
- [ ] Frontend builds successfully
- [ ] Database connection works
- [ ] All API endpoints respond

### Weekly Checks
- [ ] Full feature testing
- [ ] Performance monitoring
- [ ] Security audit
- [ ] Database backup verification

## Test Data Cleanup

### Reset Test Data
```bash
cd backend
npm run seed
```

### Clear All Data
```javascript
// In MongoDB shell
use lms_database
db.dropDatabase()
```

### Clear Specific Collection
```javascript
db.users.deleteMany({})
db.courses.deleteMany({})
db.progresses.deleteMany({})
```

## Success Criteria

✅ All authentication flows work correctly
✅ All user roles have appropriate permissions
✅ Courses can be created and managed
✅ Students can enroll and track progress
✅ Quizzes work and scores are saved
✅ UI is responsive on all devices
✅ No console errors
✅ API responses are fast (<500ms)
✅ Database queries are optimized
✅ Security measures are in place

---

**Happy Testing! 🧪**
