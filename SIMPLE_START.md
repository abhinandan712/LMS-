# 🎯 SIMPLE 3-STEP STARTUP GUIDE

## ✨ EASIEST WAY TO START YOUR LMS

---

## 📌 STEP 1: Start MongoDB

**Open Command Prompt as Administrator** and run:
```bash
net start MongoDB
```

**OR** if that doesn't work, open regular Command Prompt and run:
```bash
mongod
```
(Keep this window open if using mongod)

---

## 📌 STEP 2: Start Backend

**Double-click this file:**
```
start-backend.bat
```

**OR** open Command Prompt and run:
```bash
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE"
start-backend.bat
```

**Wait until you see:** "Server running on port 5000"

✅ **Keep this window open!**

---

## 📌 STEP 3: Start Frontend

**Double-click this file:**
```
start-frontend.bat
```

**OR** open NEW Command Prompt and run:
```bash
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE"
start-frontend.bat
```

**Browser will automatically open to:** http://localhost:3000

✅ **Keep this window open too!**

---

## 🎉 DONE! Now Register

1. Fill in the registration form
2. Choose your role (Student/Instructor)
3. Click Register
4. Start using your LMS!

---

## ⚠️ IF REGISTRATION FAILS

### Check These:

1. **Is MongoDB running?**
   - Look at the MongoDB terminal
   - Should not show any errors

2. **Is Backend running?**
   - Look at the backend terminal
   - Should show "Server running on port 5000"
   - Should show "MongoDB Connected"

3. **Is Frontend running?**
   - Look at the frontend terminal
   - Should show "Compiled successfully"

### Still Not Working?

**Try this:**

1. Close all terminals (Ctrl+C)
2. Restart MongoDB
3. Run backend again: `start-backend.bat`
4. Run frontend again: `start-frontend.bat`
5. Try registering again

---

## 🔧 MANUAL METHOD (If batch files don't work)

### Terminal 1 - Backend:
```bash
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE\backend"
npm start
```

### Terminal 2 - Frontend:
```bash
cd "c:\Users\abhik\OneDrive\Desktop\LMS WEBSITE\frontend"
npm start
```

---

## 📊 WHAT YOU SHOULD SEE

### Backend Terminal:
```
MongoDB Connected
Server running on port 5000
```

### Frontend Terminal:
```
Compiled successfully!
Local: http://localhost:3000
```

### Browser:
```
Register for LMS
[Registration Form]
```

---

## ✅ SUCCESS CHECKLIST

- [ ] MongoDB is running (no errors)
- [ ] Backend shows "Server running on port 5000"
- [ ] Frontend shows "Compiled successfully"
- [ ] Browser opened to http://localhost:3000
- [ ] Registration form is visible

**If all checked, you're ready to register and use the LMS!**

---

## 🎓 AFTER REGISTRATION

### As Student:
- Browse courses
- Enroll in courses
- Watch lessons
- Take quizzes
- Track progress

### As Instructor:
- Create courses
- Add video lessons
- Create quizzes
- Publish courses

### As Admin:
- Manage users
- View statistics
- Monitor platform

---

## 🛑 TO STOP THE SERVERS

Press `Ctrl+C` in each terminal window

---

## 💡 REMEMBER

**Always keep these running:**
1. MongoDB (Terminal 1)
2. Backend (Terminal 2)
3. Frontend (Terminal 3)

**Don't close these windows while using the LMS!**

---

## 📞 NEED HELP?

Check these files:
- **START_HERE.md** - Detailed instructions
- **ERROR_FIX_GUIDE.md** - Troubleshooting
- **QUICK_REFERENCE.md** - Quick commands

---

**🚀 Ready? Double-click `start-backend.bat` and `start-frontend.bat` to begin!**
