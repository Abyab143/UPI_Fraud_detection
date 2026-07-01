# 🛡️ UPI Fraud Detection Website - Complete Setup Guide

## ✨ What's New

Your UPI Fraud Detection website is now **fully functional** with:

✅ **Python ML Model** - SGDClassifier with partialfit for real-time learning  
✅ **Fraud Detection Page** - Beautiful React interface at `/fraud-detector`  
✅ **Sample Data Demo** - Pre-loaded transactions for testing  
✅ **User Predictions** - Custom transaction input form  
✅ **Live Feedback System** - Model retrains immediately from user corrections  
✅ **Model Statistics** - Real-time accuracy and prediction metrics  
✅ **Database Integration** - MongoDB tracks all transactions and feedback

---

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- Python 3.8+
- MongoDB running locally or connection string ready
- npm or yarn package manager

### Step 1: Install Python Dependencies

Open terminal in `Backend` folder:

```bash
pip install -r requirements.txt
```

Or install individual packages:

```bash
pip install scikit-learn==1.3.2
pip install numpy==1.24.3
pip install pandas==2.0.3
pip install joblib==1.3.2
```

### Step 2: Install Frontend Dependencies

Open terminal in `Frontend` folder:

```bash
npm install
```

This installs lucide-react icons that the new fraud detector page uses.

### Step 3: Install Backend Dependencies

Open terminal in `Backend` folder:

```bash
npm install
```

### Step 4: Setup Environment Variables

Create `.env` file in `Backend` folder:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/upi_fraud_detection
JWT_SECRET=your_secure_jwt_secret_key_here
DB_NAME=upi_fraud_detection
```

### Step 5: Start MongoDB

Make sure MongoDB is running:

```bash
# On Windows
mongod

# On Mac
brew services start mongodb-community

# Or use MongoDB Atlas (cloud)
# Update MONGO_URI in .env with your cloud connection string
```

### Step 6: Start the Backend Server

Terminal in `Backend` folder:

```bash
npm run server
```

Expected output:

```
Server started on port 5000
MongoDB connected to: upi_fraud_detection
```

### Step 7: Start the Frontend Dev Server

Terminal in `Frontend` folder:

```bash
npm run dev
```

Expected output:

```
VITE v... ready in ... ms
➜  Local:   http://localhost:5173/
```

### Step 8: Open Your Browser

Navigate to: **http://localhost:5173/**

---

## 🎯 Using the Fraud Detection Page

### Access Point

Click **"Fraud Detector"** link in the header navigation

OR

Go directly to: `http://localhost:5173/fraud-detector`

### Features Available

#### 1️⃣ **Sample Data Viewer** (Left Panel)

- Shows 5 pre-loaded transactions
- Click "Check Fraud" to see model prediction
- Each sample has:
  - Amount (₹)
  - Time of Day (0-23)
  - Merchant Category (0-10)
  - Location Risk (0-1)

#### 2️⃣ **Transaction Input Form** (Right Panel)

- Enter your own transaction details:
  - Amount in rupees
  - Time (hour 0-23)
  - Merchant category dropdown
  - Location risk slider (0-1)
- Click "Analyze Transaction" to predict

#### 3️⃣ **Prediction Result**

Displays:

- **FRAUD** or **SAFE** status (large text)
- **Fraud Probability** as percentage (0-100%)
- **Risk Level** badge (Low/Medium/High Risk)
- **Model Confidence** percentage
- **Interpretation** of the result

Color coding:

- 🟢 **Green**: Safe transaction (fraud probability < 40%)
- 🟡 **Yellow**: Suspicious (fraud probability 40-70%)
- 🔴 **Red**: Likely fraud (fraud probability > 70%)

#### 4️⃣ **Feedback Widget**

After prediction, rate accuracy:

- ✅ "Yes, this prediction is correct" → No feedback needed
- ❌ "No, this is actually SAFE" → Model learns it's NOT fraud
- ❌ "No, this is actually FRAUD" → Model learns it IS fraud

When feedback submitted:

- Model immediately retrains with your correction
- Accuracy percentage updates
- "Thank you" message displays

#### 5️⃣ **Model Statistics Dashboard**

Top of page shows real-time stats:

- **Total Predictions**: Number of transactions analyzed
- **Model Accuracy**: Percentage of correct predictions
- **Fraud Detected**: Count of flagged transactions
- **Model Updates**: Times model was retrained from feedback

---

## 📊 Backend API Endpoints

### Public Endpoints (No Auth Required)

**GET /api/fraud/sample-data**

```bash
curl http://localhost:5000/api/fraud/sample-data
```

Returns: 5 sample transactions with predictions

**POST /api/fraud/predict**

```bash
curl -X POST http://localhost:5000/api/fraud/predict \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 15000,
    "time_of_day": 14,
    "merchant_category": 5,
    "location_risk": 0.3
  }'
```

Returns: Fraud prediction with probability and confidence

**POST /api/fraud/feedback**

```bash
curl -X POST http://localhost:5000/api/fraud/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "transactionId": "transaction_id_here",
    "correct_label": 0
  }'
```

Returns: Confirmation that model was retrained

**GET /api/fraud/model-stats**

```bash
curl http://localhost:5000/api/fraud/model-stats
```

Returns: Model performance statistics

### Protected Endpoints (Requires Auth)

**GET /api/fraud/history/:userId**
Returns user's prediction history (requires JWT token)

---

## 🔄 How the ML Model Works

### Initialization

1. On first run, model initializes with 150 synthetic transactions
2. SGDClassifier is trained on heuristic-based labels
3. Model + scaler saved to `fraud_model.pkl`

### Prediction

1. User inputs transaction features
2. Features are scaled using fitted StandardScaler
3. Model predicts fraud probability (0-1)
4. Returns: fraud_probability, is_fraud (0/1), confidence

### Learning from Feedback

1. User marks prediction as wrong
2. Correct label sent to backend
3. `partial_fit()` called on SGDClassifier
4. Model weights updated incrementally
5. Updated model saved to disk
6. **Model immediately improves** for next prediction

**Example**: If model incorrectly flagged a safe transaction as fraud, user provides feedback → model learns and reduces false positives going forward.

---

## 🧪 Testing the System

### Test Scenario 1: Safe Transaction

```
Amount: 5,000
Time: 14:00
Category: 0 (Retail)
Location Risk: 0.2
Expected: SAFE (green)
```

### Test Scenario 2: Suspicious Transaction

```
Amount: 40,000
Time: 02:00 (2 AM)
Category: 8 (Unknown)
Location Risk: 0.8
Expected: FRAUD (red)
```

### Test Scenario 3: Model Learning

1. Enter transaction → Get prediction
2. If prediction seems wrong, click "No, this is wrong"
3. Select correct label
4. Check another similar transaction
5. Observe: Model now makes better prediction (improved accuracy)

---

## 📁 File Structure - What Was Added

### Backend

```
Backend/
├── models/
│   ├── fraudModel.py           ✨ NEW - SGDClassifier ML model
│   ├── fraudModel_runner.py    ✨ NEW - Python script runner
│   ├── Transaction.js          ✨ NEW - Transaction schema
│   └── ModelFeedback.js        ✨ NEW - Feedback tracking schema
├── routes/
│   └── fraud.js                ✨ NEW - Fraud detection endpoints
├── utils/
│   └── fraudDetection.js       ✨ NEW - Prediction utilities
├── requirements.txt            ✨ NEW - Python dependencies
└── server.js                   🔄 UPDATED - Added fraud routes
```

### Frontend

```
Frontend/
├── src/
│   ├── pages/
│   │   └── FraudDetector/      ✨ NEW FOLDER
│   │       ├── FraudDetectorPage.jsx        ✨ Main page
│   │       ├── SampleDataViewer.jsx         ✨ Sample display
│   │       ├── TransactionInputForm.jsx     ✨ User input
│   │       ├── PredictionResult.jsx         ✨ Result display
│   │       └── FeedbackWidget.jsx           ✨ Feedback form
│   ├── api.js                  🔄 UPDATED - Added fraud APIs
│   ├── App.jsx                 🔄 UPDATED - Added /fraud-detector route
│   └── componennts/
│       └── Header.jsx          🔄 UPDATED - Added nav link
└── package.json                🔄 UPDATED - Added lucide-react
```

---

## 🐛 Troubleshooting

### Python Module Not Found

```
Error: ModuleNotFoundError: No module named 'sklearn'
```

**Fix**: Ensure Python dependencies installed:

```bash
pip install -r Backend/requirements.txt
```

### Port Already in Use

```
Error: Port 5000 already in use
```

**Fix**: Change PORT in .env file or kill process using port 5000

### MongoDB Connection Failed

```
Error: connect ECONNREFUSED
```

**Fix**:

- Start MongoDB: `mongod`
- Or update MONGO_URI to MongoDB Atlas cloud connection

### Frontend Not Loading Components

```
Error: Cannot find module 'lucide-react'
```

**Fix**: Install frontend dependencies:

```bash
cd Frontend && npm install
```

### Model Not Retraining

**Check logs** in Backend terminal for Python errors
Make sure `fraud_model.pkl` file exists and is writable

---

## 🎨 UI Customization

All components use **Tailwind CSS** matching your existing design:

- Color scheme: Blues, greens, reds for status indicators
- Responsive design: Works on mobile, tablet, desktop
- Animations: Smooth transitions using Tailwind classes

To customize colors, edit Tailwind color values in component JSX.

---

## 📈 Next Steps (Optional Enhancements)

1. **Add Authentication to Fraud Page**
   - Save user predictions to MongoDB
   - Show prediction history per user
   - Compare user's feedback patterns

2. **Advanced Model Features**
   - Add more transaction features (device fingerprint, MCC, etc.)
   - Use GridSearchCV to optimize hyperparameters
   - Implement cross-validation

3. **Dashboard Enhancements**
   - Model performance graphs over time
   - Feature importance visualization
   - Confusion matrix display

4. **Production Deployment**
   - Deploy to Heroku, AWS, or DigitalOcean
   - Use environment variables for secrets
   - Add Redis for model caching

---

## ✅ Verification Checklist

- [ ] Python dependencies installed (`pip install -r requirements.txt`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] MongoDB running locally or connection string in .env
- [ ] Backend server running on http://localhost:5000
- [ ] Frontend dev server running on http://localhost:5173
- [ ] Can access `/fraud-detector` page
- [ ] Sample data loads in left panel
- [ ] Can enter custom transaction and get prediction
- [ ] Fraud probability bar displays correctly
- [ ] Feedback buttons work
- [ ] Model retrains after feedback
- [ ] Model statistics update

---

## 📞 Support

If you encounter issues:

1. Check terminal output for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check .env file has correct values
5. Clear browser cache if UI issues persist

**Happy fraud detecting! 🛡️✨**
