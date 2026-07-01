# 🚀 Quick Start Guide - Run Your Application

## 📋 Prerequisites

- Node.js installed
- npm installed
- Python 3.13+ (for ML models)
- MongoDB Atlas account configured

---

## 🎯 Step 1: Start Backend Server

Open **PowerShell** or **Terminal** and run:

```bash
cd "C:\Users\abyab\OneDrive\Desktop\Python\Projects\Frontend\UPI_Fraud_detection\Backend"
npm start
```

✅ You should see:

```
Server started on port 5000
```

**Backend is running on**: `http://localhost:5000`

---

## 🎨 Step 2: Start Frontend Dev Server

Open **New PowerShell/Terminal** and run:

```bash
cd "C:\Users\abyab\OneDrive\Desktop\Python\Projects\Frontend\UPI_Fraud_detection\Frontend"
npm run dev
```

✅ You should see:

```
VITE v6.2.6  ready in XXXms
➜  Local:   http://localhost:5174/
```

**Frontend is running on**: `http://localhost:5174`

---

## 💻 Step 3: Open Application

1. Open your browser
2. Go to: `http://localhost:5174`

---

## 🔐 Step 4: Test Authentication

### Register New Account

1. Click **"Get Started"** button
2. Fill in:
   - Full Name: Any name (e.g., "John Doe")
   - Email: Any email (e.g., "john@example.com")
   - Password: At least 6 characters
3. Click **"Sign Up"**
4. You'll be redirected to Fraud Detector page ✅

### Alternative: Login

1. If already registered, click **"Login"**
2. Enter email and password
3. Click **"Sign In"**
4. You'll be redirected to Fraud Detector page ✅

---

## 👤 Step 5: View User Profile

1. Click your **username** in the top-right header
2. Click **"My Profile"**
3. You'll see:
   - Your profile information
   - Transaction statistics
   - Recent transactions history

---

## 🔍 Step 6: Use Fraud Detector

1. Go to **Fraud Detector** page
2. Either:
   - **Check Sample Data**: Click "Check" on any sample transaction
   - **Enter Custom Transaction**: Fill the form with transaction details
3. See real-time fraud prediction
4. Provide feedback to improve the model

---

## 📊 Step 7: Monitor Your Stats

1. Go to **User Profile** (via username menu)
2. See your:
   - Total transactions analyzed
   - Fraud detected count
   - Safe transactions count
   - Recent transaction list

---

## 🆘 Troubleshooting

### Issue: "Cannot connect to backend"

**Solution**:

- Make sure Backend server is running on port 5000
- Check if `.env` file exists in Backend folder
- Verify MongoDB connection in .env

### Issue: "Lucide-react import error"

**Solution**:

- All dependencies are already installed
- Try: `npm install` in Frontend folder

### Issue: "Port 5000 already in use"

**Solution**:

- Kill the process using port 5000
- Or change PORT in `.env` file

### Issue: "MongoDB connection error"

**Solution**:

- Check MongoDB Atlas credentials in `.env`
- Verify internet connection
- Make sure IP is whitelisted in MongoDB Atlas

---

## 📱 API Endpoints Ready

```
✅ GET  /api/auth/me
✅ POST /api/auth/login
✅ POST /api/auth/register
✅ POST /api/auth/logout

✅ GET  /api/fraud/model-stats
✅ GET  /api/fraud/sample-data
✅ POST /api/fraud/predict
✅ POST /api/fraud/feedback
✅ GET  /api/fraud/history/:userId
```

---

## 🎯 Features Working

- ✅ User registration & login
- ✅ Persistent sessions (localStorage)
- ✅ User profile page
- ✅ Transaction history
- ✅ Fraud detection predictions
- ✅ User feedback system
- ✅ Model statistics
- ✅ Protected routes
- ✅ Responsive design
- ✅ Beautiful animations

---

## 💡 Tips

1. **Test Multiple Users**: Register different accounts to test
2. **Check Console**: Open browser DevTools (F12) to see logs
3. **Monitor Backend**: Terminal shows API requests
4. **Try Predictions**: Use sample data or enter custom transactions
5. **Provide Feedback**: Help the model learn from corrections

---

## 📞 Support

If you encounter any issues:

1. Check the browser console (F12)
2. Check the terminal outputs
3. Verify all dependencies are installed
4. Ensure both servers are running

---

## 🎉 You're All Set!

Your UPI Fraud Detection application is ready to use. Enjoy! 🚀
