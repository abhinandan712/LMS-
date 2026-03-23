# FIX REGISTRATION ERROR

## Problem: MongoDB is NOT running

## Solution:

### Step 1: Start MongoDB
Right-click `start-mongodb.bat` and select "Run as Administrator"

OR open Command Prompt and run:
```bash
mongod
```

### Step 2: Start Backend
```bash
cd backend
npm start
```

Wait for "MongoDB Connected"

### Step 3: Start Frontend
```bash
cd frontend
npm start
```

### Step 4: Register Again
Go to http://localhost:3000 and register

## Done!
