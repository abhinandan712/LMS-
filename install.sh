#!/bin/bash

echo "================================"
echo "LMS System - Installation Script"
echo "================================"
echo ""

echo "[1/4] Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Backend installation failed!"
    exit 1
fi
echo "Backend dependencies installed successfully!"
echo ""

echo "[2/4] Installing Frontend Dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend installation failed!"
    exit 1
fi
echo "Frontend dependencies installed successfully!"
echo ""

echo "[3/4] Checking MongoDB..."
echo "Please ensure MongoDB is running on your system."
echo ""

echo "[4/4] Setup Complete!"
echo ""
echo "================================"
echo "Next Steps:"
echo "================================"
echo "1. Start MongoDB (if not running)"
echo "2. Open terminal 1: cd backend && npm start"
echo "3. Open terminal 2: cd frontend && npm start"
echo "4. Open browser: http://localhost:3000"
echo ""
echo "For detailed instructions, see QUICKSTART.md"
echo "================================"
