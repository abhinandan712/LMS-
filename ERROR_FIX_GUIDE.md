# Error Fix Guide - LMS System

## Common Errors and Solutions

### 1. Backend Errors

#### Error: "Cannot find module 'express'"
**Solution:**
```bash
cd backend
npm install
```

#### Error: "MongooseServerSelectionError: connect ECONNREFUSED"
**Solution:**
- Start MongoDB service:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```
- Or check if MongoDB URI is correct in `backend/.env`

#### Error: "Port 5000 is already in use"
**Solution:**
Update `backend/.env`:
```env
PORT=5001
```
Then update `frontend/src/api.js`:
```javascript
baseURL: 'http://localhost:5001/api'
```

#### Error: "JWT_SECRET is not defined"
**Solution:**
Make sure `backend/.env` exists with:
```env
JWT_SECRET=your_secret_key_here_change_in_production
```

#### Error: "Cannot POST /api/auth/login"
**Solution:**
- Ensure backend server is running
- Check routes are properly imported in `server.js`
- Verify CORS is enabled

### 2. Frontend Errors

#### Error: "Module not found: Can't resolve 'react-router-dom'"
**Solution:**
```bash
cd frontend
npm install react-router-dom react-icons axios
```

#### Error: "react-scripts: command not found"
**Solution:**
```bash
cd frontend
npm install react-scripts --save-dev
```

#### Error: "Failed to compile - Cannot find module './api'"
**Solution:**
Ensure `frontend/src/api.js` exists with correct content

#### Error: "Network Error" when calling API
**Solution:**
- Ensure backend is running on http://localhost:5000
- Check CORS is enabled in backend
- Verify API baseURL in `frontend/src/api.js`

#### Error: "Cannot read property 'role' of null"
**Solution:**
- Clear localStorage: `localStorage.clear()`
- Login again to get fresh token

### 3. Database Errors

#### Error: "User validation failed: email: Path `email` is required"
**Solution:**
Ensure all required fields are provided in registration form

#### Error: "E11000 duplicate key error collection"
**Solution:**
Email already exists. Use different email or delete existing user from MongoDB

#### Error: "Cast to ObjectId failed"
**Solution:**
- Check if valid MongoDB ObjectId is being passed
- Verify course/lesson/quiz IDs are correct

### 4. Authentication Errors

#### Error: "Not authorized to access this route"
**Solution:**
- Check if token is stored in localStorage
- Verify token is not expired
- Re-login to get new token

#### Error: "User role student is not authorized"
**Solution:**
- User doesn't have permission for this action
- Admin can change user role in database or admin panel

### 5. File Upload Errors

#### Error: "Multer: Unexpected field"
**Solution:**
Ensure form field name matches multer configuration:
```javascript
upload.single('video')  // field name must be 'video'
```

#### Error: "File too large"
**Solution:**
Update file size limit in `backend/middleware/upload.js`:
```javascript
limits: { fileSize: 200 * 1024 * 1024 } // 200MB
```

## Installation Issues

### Issue: npm install fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: React app won't start
**Solution:**
```bash
cd frontend
# Delete node_modules
rm -rf node_modules

# Clear cache
npm cache clean --force

# Reinstall
npm install

# Start
npm start
```

## Step-by-Step Fix Process

### If Backend Won't Start:

1. **Check MongoDB is running:**
```bash
# Test MongoDB connection
mongosh
# or
mongo
```

2. **Verify .env file exists:**
```bash
cd backend
cat .env  # Linux/Mac
type .env  # Windows
```

3. **Install dependencies:**
```bash
npm install
```

4. **Check for syntax errors:**
```bash
node server.js
```

5. **Use nodemon for development:**
```bash
npm install -g nodemon
npm run dev
```

### If Frontend Won't Start:

1. **Check Node version:**
```bash
node --version  # Should be v14 or higher
```

2. **Install dependencies:**
```bash
cd frontend
npm install
```

3. **Clear React cache:**
```bash
rm -rf node_modules/.cache
```

4. **Start development server:**
```bash
npm start
```

### If API Calls Fail:

1. **Check backend is running:**
   - Open http://localhost:5000 in browser
   - Should see: `{"message": "LMS API is running"}`

2. **Check CORS configuration:**
   - Verify `cors()` is used in `backend/server.js`

3. **Check API baseURL:**
   - Open `frontend/src/api.js`
   - Verify: `baseURL: 'http://localhost:5000/api'`

4. **Test API with curl:**
```bash
curl http://localhost:5000/api/courses
```

## Database Setup Issues

### Reset Database:
```javascript
// In MongoDB shell
use lms_database
db.dropDatabase()
```

### Create Admin User Manually:
```javascript
// In MongoDB shell
use lms_database
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Check Collections:
```javascript
// In MongoDB shell
use lms_database
show collections
db.users.find().pretty()
db.courses.find().pretty()
```

## Browser Console Errors

### "Uncaught TypeError: Cannot read property 'map' of undefined"
**Solution:**
Add null checks:
```javascript
{courses?.map(course => ...)}
// or
{courses && courses.map(course => ...)}
```

### "Warning: Each child in a list should have a unique key prop"
**Solution:**
Add key prop to mapped elements:
```javascript
{courses.map(course => (
  <div key={course._id}>...</div>
))}
```

## Production Deployment Issues

### Environment Variables:
Create `.env.production`:
```env
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=strong_random_secret_key
NODE_ENV=production
```

### Build Frontend:
```bash
cd frontend
npm run build
```

### Serve Static Files:
Add to `backend/server.js`:
```javascript
app.use(express.static(path.join(__dirname, '../frontend/build')));
```

## Testing Checklist

- [ ] MongoDB is running
- [ ] Backend .env file exists
- [ ] Backend dependencies installed
- [ ] Backend server starts without errors
- [ ] Frontend dependencies installed
- [ ] Frontend starts without errors
- [ ] Can register new user
- [ ] Can login
- [ ] Can create course (instructor)
- [ ] Can enroll in course (student)
- [ ] Can view admin dashboard (admin)

## Getting Help

If errors persist:

1. **Check console logs:**
   - Backend terminal
   - Browser console (F12)

2. **Check network tab:**
   - Open DevTools (F12)
   - Go to Network tab
   - Check API responses

3. **Verify file structure:**
```bash
# Should match this structure
LMS WEBSITE/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── api.js
    │   └── App.js
    └── package.json
```

4. **Test individual components:**
   - Test backend API with Postman
   - Test frontend components separately
   - Check database connections

## Quick Reset

If everything is broken, start fresh:

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm start

# Frontend (new terminal)
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start

# MongoDB
mongosh
use lms_database
db.dropDatabase()
```

Then register new users and test again.

## Contact & Support

- Check README.md for detailed documentation
- Review QUICKSTART.md for setup instructions
- Check GitHub issues for similar problems
- Create new issue with error logs

---

**Remember:** Always check both backend and frontend terminals for error messages!
