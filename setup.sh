#!/bin/bash

# UPI Fraud Detection - Quick Setup Script
# This script installs all dependencies for the project

echo ""
echo "===================================="
echo "UPI Fraud Detection - Setup Script"
echo "===================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 is not installed"
    echo "Please install Python 3.8+ from https://www.python.org"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js 16+ from https://nodejs.org"
    exit 1
fi

echo "✓ Python found: $(python3 --version)"
echo "✓ Node.js found: $(node --version)"
echo ""

# Install Python dependencies
echo "Installing Python dependencies..."
cd Backend
pip3 install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install Python dependencies"
    exit 1
fi
echo "✓ Python dependencies installed"
cd ..
echo ""

# Install Backend Node dependencies
echo "Installing Backend dependencies..."
cd Backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install Backend dependencies"
    exit 1
fi
echo "✓ Backend dependencies installed"
cd ..
echo ""

# Install Frontend Node dependencies
echo "Installing Frontend dependencies..."
cd Frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install Frontend dependencies"
    exit 1
fi
echo "✓ Frontend dependencies installed"
cd ..
echo ""

# Check if .env exists in Backend
if [ ! -f "Backend/.env" ]; then
    echo "Creating Backend/.env file..."
    cat > Backend/.env << EOF
PORT=5000
MONGO_URI=mongodb://localhost:27017/upi_fraud_detection
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
DB_NAME=upi_fraud_detection
EOF
    echo "✓ Created Backend/.env (Please update with your MongoDB connection!)"
else
    echo "✓ Backend/.env already exists"
fi
echo ""

echo "===================================="
echo "Setup Complete!"
echo "===================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Make sure MongoDB is running:"
echo "   mongod"
echo ""
echo "2. Start the Backend server (Terminal 1):"
echo "   cd Backend"
echo "   npm run server"
echo ""
echo "3. Start the Frontend dev server (Terminal 2):"
echo "   cd Frontend"
echo "   npm run dev"
echo ""
echo "4. Open your browser:"
echo "   http://localhost:5173"
echo ""
echo "5. Click 'Fraud Detector' in the navigation"
echo ""
echo "For detailed instructions, see SETUP_GUIDE.md"
echo ""
