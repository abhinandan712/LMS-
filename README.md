# Learning Management System (LMS)

A modern, full-stack Learning Management System built with React, Node.js, Express, and MongoDB.

## Features

### 🎓 Three User Roles
- **Admin**: Manage users, courses, and view system statistics
- **Instructor**: Create courses, upload video lessons, create quizzes
- **Student**: Browse courses, enroll, track progress, take quizzes

### 📚 Core Functionality
- ✅ User authentication with JWT
- ✅ Course creation and management
- ✅ Video lesson uploads
- ✅ Quiz creation and assessment
- ✅ Progress tracking
- ✅ Course enrollment system
- ✅ Responsive design
- ✅ Role-based access control

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios
- React Icons
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Multer for file uploads

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms_database
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Usage

### First Time Setup

1. **Register as Admin**:
   - Go to `http://localhost:3000/register`
   - Create an account with role "Student" (default)
   - Manually update the role to "admin" in MongoDB

2. **Create Instructor Account**:
   - Register with role "Instructor"
   - Or use Admin dashboard to change user role

3. **Create Student Account**:
   - Register with role "Student"

### Admin Dashboard
- View system statistics
- Manage all users (change roles, delete users)
- View all courses
- Monitor platform activity

### Instructor Dashboard
- Create new courses
- Add video lessons to courses
- Create quizzes
- Publish/unpublish courses
- View enrolled students

### Student Dashboard
- Browse available courses
- Enroll in courses
- Watch video lessons
- Track learning progress
- Take quizzes
- View completion percentage

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all published courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (Instructor/Admin)
- `PUT /api/courses/:id` - Update course (Instructor/Admin)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin)
- `GET /api/courses/instructor` - Get instructor's courses
- `POST /api/courses/:id/enroll` - Enroll in course (Student)

### Lessons
- `POST /api/lessons` - Create lesson (Instructor/Admin)
- `PUT /api/lessons/:id` - Update lesson (Instructor/Admin)
- `DELETE /api/lessons/:id` - Delete lesson (Instructor/Admin)

### Quizzes
- `POST /api/quizzes` - Create quiz (Instructor/Admin)
- `GET /api/quizzes/:id` - Get quiz
- `POST /api/quizzes/:id/submit` - Submit quiz (Student)

### Progress
- `GET /api/progress/student` - Get student's progress
- `GET /api/progress/:courseId` - Get course progress
- `POST /api/progress/:courseId/lesson/:lessonId` - Mark lesson complete

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user role
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/courses` - Get all courses

### File Upload
- `POST /api/upload/video` - Upload video
- `POST /api/upload/image` - Upload image
- `POST /api/upload/document` - Upload document

## Database Models

### User
- name, email, password
- role (admin, instructor, student)
- avatar, bio
- enrolledCourses

### Course
- title, description, category
- instructor, level, price
- thumbnail, duration
- lessons, quizzes
- enrolledStudents
- isPublished

### Lesson
- title, description
- videoUrl, duration, order
- course, resources

### Quiz
- title, course
- questions (with options and correct answers)
- passingScore, timeLimit

### Progress
- student, course
- completedLessons
- quizScores
- progressPercentage
- lastAccessed

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Protected routes
- Input validation
- Secure file uploads

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Future Enhancements

- [ ] Video streaming optimization
- [ ] Real-time notifications
- [ ] Discussion forums
- [ ] Certificate generation
- [ ] Payment integration
- [ ] Advanced analytics
- [ ] Live classes
- [ ] Assignment submissions
- [ ] Peer reviews
- [ ] Email notifications

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Change PORT in backend `.env`
- Update API baseURL in frontend `src/api.js`

### CORS Issues
- Ensure backend CORS is configured
- Check frontend API baseURL matches backend

## License

MIT License

## Author

Built with ❤️ for modern education

## Support

For issues and questions, please create an issue in the repository.
