# 🚀 QUICK REFERENCE CARD

## ⚡ Start Commands

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run seed
npm start

# Terminal 2 - Frontend  
cd frontend
npm install
npm start
```

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **API Test**: http://localhost:5000/api/courses

## 🔑 Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@lms.com | admin123 |
| Instructor | instructor@lms.com | instructor123 |
| Student | student@lms.com | student123 |

## 📁 Key Files

### Backend
- `server.js` - Entry point
- `config/db.js` - Database connection
- `models/` - Database schemas
- `controllers/` - Business logic
- `routes/` - API endpoints
- `.env` - Environment variables

### Frontend
- `src/App.js` - Main component
- `src/api.js` - API configuration
- `src/App.css` - Global styles
- `src/components/` - React components

## 🔧 Common Commands

```bash
# Install dependencies
npm install

# Start backend
npm start

# Start backend with auto-reload
npm run dev

# Seed test data
npm run seed

# Start frontend
npm start

# Build frontend for production
npm run build
```

## 🐛 Quick Fixes

### MongoDB not running
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### Port already in use
Edit `backend/.env`:
```env
PORT=5001
```

### Clear and reseed database
```bash
cd backend
npm run seed
```

### Reset everything
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

## 📚 Documentation

- **README.md** - Complete documentation
- **QUICKSTART.md** - Quick setup guide
- **ERROR_FIX_GUIDE.md** - Troubleshooting
- **TESTING_GUIDE.md** - Testing instructions
- **SETUP_INSTRUCTIONS.md** - Detailed setup
- **PROJECT_SUMMARY.md** - Project overview
- **COMPLETION_SUMMARY.md** - What's included

## ✅ Features Checklist

- [x] User registration & login
- [x] Admin dashboard
- [x] Instructor dashboard
- [x] Student dashboard
- [x] Course creation
- [x] Video lessons
- [x] Quiz system
- [x] Progress tracking
- [x] Enrollment system
- [x] Responsive design

## 🎯 Test Flow

1. **Seed data**: `npm run seed`
2. **Start servers**: Backend + Frontend
3. **Login**: student@lms.com / student123
4. **Browse**: View available courses
5. **Enroll**: Click "Enroll Now"
6. **Learn**: Watch lessons, take quizzes
7. **Track**: View progress percentage

## 📊 API Endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

### Courses
- GET `/api/courses`
- POST `/api/courses`
- GET `/api/courses/:id`
- POST `/api/courses/:id/enroll`

### Lessons
- POST `/api/lessons`
- PUT `/api/lessons/:id`
- DELETE `/api/lessons/:id`

### Quizzes
- POST `/api/quizzes`
- GET `/api/quizzes/:id`
- POST `/api/quizzes/:id/submit`

### Progress
- GET `/api/progress/student`
- GET `/api/progress/:courseId`
- POST `/api/progress/:courseId/lesson/:lessonId`

### Admin
- GET `/api/admin/stats`
- GET `/api/admin/users`
- PUT `/api/admin/users/:id`
- DELETE `/api/admin/users/:id`

## 🔒 Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms_database
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

## 💡 Tips

- Always start MongoDB first
- Use `npm run seed` for test data
- Check console for errors
- Clear browser cache if issues
- Use Chrome DevTools for debugging

## 🎓 Sample Courses (After Seeding)

1. Introduction to Web Development
2. Advanced React Development
3. Node.js Backend Development

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚨 Emergency Reset

```bash
# Stop all servers (Ctrl+C)

# Backend
cd backend
rm -rf node_modules
npm install
npm run seed
npm start

# Frontend (new terminal)
cd frontend
rm -rf node_modules
npm install
npm start
```

## 📞 Need Help?

1. Check ERROR_FIX_GUIDE.md
2. Review console logs
3. Verify MongoDB is running
4. Check .env file exists
5. Ensure ports are free

---

**Quick Start**: `cd backend && npm install && npm run seed && npm start`

**Then**: `cd frontend && npm install && npm start`

**Access**: http://localhost:3000

**Login**: student@lms.com / student123

---

✨ **Happy Learning!** ✨
