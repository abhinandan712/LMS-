# Quick Start Guide

## Step-by-Step Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 3. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
# or
mongod
```

### 4. Start Backend Server
```bash
cd backend
npm start
```
Backend runs on: http://localhost:5000

### 5. Start Frontend (in new terminal)
```bash
cd frontend
npm start
```
Frontend runs on: http://localhost:3000

## Test Accounts

### Create Admin Account
1. Register at http://localhost:3000/register
2. Use MongoDB Compass or CLI to change role to "admin":
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

### Create Instructor Account
- Register with role: "Instructor"

### Create Student Account
- Register with role: "Student" (default)

## Quick Test Flow

1. **As Instructor**:
   - Login → Create Course → Add Lessons → Publish Course

2. **As Student**:
   - Login → Browse Courses → Enroll → Watch Lessons → Take Quiz

3. **As Admin**:
   - Login → View Stats → Manage Users → View All Courses

## Common Issues

### Port 5000 already in use
Change PORT in `backend/.env` to 5001 or another port

### MongoDB connection failed
- Check if MongoDB is running
- Verify MONGODB_URI in `backend/.env`

### Cannot find module errors
Run `npm install` in both backend and frontend directories

### CORS errors
Ensure backend is running before starting frontend

## API Testing with Postman/Thunder Client

### Register User
```
POST http://localhost:5000/api/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
```

Copy the token from response and use in Authorization header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

## Project Structure

```
LMS WEBSITE/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & upload middleware
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── uploads/         # Uploaded files
│   ├── .env            # Environment variables
│   ├── package.json    # Backend dependencies
│   └── server.js       # Entry point
│
├── frontend/
│   ├── public/         # Static files
│   ├── src/
│   │   ├── components/ # React components
│   │   │   ├── Admin/
│   │   │   ├── Auth/
│   │   │   ├── Course/
│   │   │   ├── Instructor/
│   │   │   └── Student/
│   │   ├── api.js      # Axios configuration
│   │   ├── App.js      # Main component
│   │   └── index.js    # Entry point
│   └── package.json    # Frontend dependencies
│
├── .gitignore
└── README.md
```

## Next Steps

1. Customize the styling in `frontend/src/App.css`
2. Add more features (certificates, notifications, etc.)
3. Deploy to production (Heroku, Vercel, AWS, etc.)
4. Set up email notifications
5. Add payment integration for paid courses

## Support

For issues, check:
- Console logs in browser (F12)
- Backend terminal for errors
- MongoDB connection status
- Network tab for API calls

Happy Learning! 🎓
