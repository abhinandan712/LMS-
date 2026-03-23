# 🚀 START YOUR LMS - STEP BY STEP

## ⚠️ IMPORTANT: Follow these steps IN ORDER

---

## STEP 1: Start MongoDB

### Option A: If MongoDB is installed as a service
Open **Command Prompt as Administrator** (Right-click → Run as Administrator)
```bash
net start MongoDB
```

### Option B: If MongoDB is not a service
Open **Command Prompt** and run:
```bash
mongod
```
**Keep this window open!**

### Option C: Check if MongoDB is already running
```bash
mongosh
```
If it connects, MongoDB is running! Type `exit` to close.

---

## STEP 2: Start Backend Server

Open **NEW Command Prompt** (Terminal 1):

```bash
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE\backend"

npm run seed

npm start
```

**You should see:**
```
MongoDB Connected
Server running on port 5000
```

**✅ Keep this terminal open!**

---

## STEP 3: Start Frontend Server

Open **ANOTHER NEW Command Prompt** (Terminal 2):

```bash
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE\frontend"

npm start
```

**You should see:**
```
Compiled successfully!
```

**Browser will automatically open to http://localhost:3000**

**✅ Keep this terminal open too!**

---

## STEP 4: Register and Use

1. **Register Page** will open automatically
2. Fill in your details:
   - Name: Your Name
   - Email: your@email.com
   - Password: your password
   - Role: Select Student, Instructor, or Admin
3. Click **Register**
4. You'll be automatically logged in!

---

## 🎯 OR Use Pre-Created Test Accounts

If you ran `npm run seed` successfully, you can use these accounts:

**To use test accounts, you need to add a login feature back OR manually set the token.**

For now, just **register a new account** - it's easier!

---

## 🐛 TROUBLESHOOTING

### Problem: "MongoDB connection failed"
**Solution:** 
- Make sure MongoDB is running (Step 1)
- Check if MongoDB service is installed
- Try running `mongod` in a separate terminal

### Problem: "Port 5000 already in use"
**Solution:**
```bash
# Find and kill the process
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Problem: "Port 3000 already in use"
**Solution:**
```bash
# Find and kill the process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### Problem: Backend won't start
**Solution:**
```bash
cd backend
npm install
npm start
```

### Problem: Frontend won't start
**Solution:**
```bash
cd frontend
npm install
npm start
```

---

## ✅ VERIFICATION CHECKLIST

Before registering, make sure:

- [ ] MongoDB is running (no errors in terminal)
- [ ] Backend shows "Server running on port 5000"
- [ ] Frontend shows "Compiled successfully"
- [ ] Browser opened to http://localhost:3000
- [ ] You see the "Register for LMS" page

---

## 🎉 SUCCESS!

If you can see the Register page and all terminals are running without errors, you're ready to go!

**Register your account and start using the LMS!**

---

## 📞 QUICK COMMANDS SUMMARY

```bash
# Terminal 1 - MongoDB (if needed)
mongod

# Terminal 2 - Backend
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE\backend"
npm run seed
npm start

# Terminal 3 - Frontend
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE\frontend"
npm start
```

---

## 💡 TIP

Keep all 3 terminals open while using the application!
- Terminal 1: MongoDB (if running manually)
- Terminal 2: Backend Server
- Terminal 3: Frontend Server

Press `Ctrl+C` in each terminal to stop the servers when done.
