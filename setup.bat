@echo off
REM UPI Fraud Detection - Quick Setup Script
REM This script installs all dependencies for the project

echo.
echo ====================================
echo UPI Fraud Detection - Setup Script
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js 16+ from https://nodejs.org
    pause
    exit /b 1
)

echo ✓ Python found
echo ✓ Node.js found
echo.

REM Install Python dependencies
echo Installing Python dependencies...
cd Backend
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Python dependencies
    pause
    exit /b 1
)
echo ✓ Python dependencies installed
cd ..
echo.

REM Install Backend Node dependencies
echo Installing Backend dependencies...
cd Backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Backend dependencies
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed
cd ..
echo.

REM Install Frontend Node dependencies
echo Installing Frontend dependencies...
cd Frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Frontend dependencies
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed
cd ..
echo.

REM Check if .env exists in Backend
if not exist "Backend\.env" (
    echo.
    echo Creating Backend\.env file...
    (
        echo PORT=5000
        echo MONGO_URI=mongodb://localhost:27017/upi_fraud_detection
        echo JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
        echo DB_NAME=upi_fraud_detection
    ) > Backend\.env
    echo ✓ Created Backend\.env (Please update with your MongoDB connection!)
) else (
    echo ✓ Backend\.env already exists
)
echo.

echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo Next steps:
echo.
echo 1. Make sure MongoDB is running:
echo    mongod
echo.
echo 2. Start the Backend server (Terminal 1):
echo    cd Backend
echo    npm run server
echo.
echo 3. Start the Frontend dev server (Terminal 2):
echo    cd Frontend
echo    npm run dev
echo.
echo 4. Open your browser:
echo    http://localhost:5173
echo.
echo 5. Click "Fraud Detector" in the navigation
echo.
echo For detailed instructions, see SETUP_GUIDE.md
echo.
pause
