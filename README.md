# 🛡️ UPI Fraud Detection Web Application

A modern, full-stack web application that detects UPI fraud transactions in real-time using machine learning. The system learns from user feedback to continuously improve prediction accuracy.

## ✨ Features

### 🤖 Machine Learning

- **SGDClassifier Model** - Incremental learning algorithm that adapts to new patterns
- **Real-Time Retraining** - Model updates immediately from user feedback
- **Feature Analysis** - Analyzes transaction amount, time, merchant type, and location risk
- **Confidence Scoring** - Provides probability scores for predictions

### 💻 Frontend Interface

- **Fraud Detector Page** - Beautiful, interactive interface at `/fraud-detector`
- **Sample Data Demo** - 5 pre-loaded transactions for testing
- **Custom Transaction Input** - Enter your own transaction details for analysis
- **Visual Feedback** - Color-coded results (Green=Safe, Yellow=Suspicious, Red=Fraud)
- **Model Statistics** - Real-time dashboard showing model performance metrics
- **User Feedback System** - Mark predictions as correct/incorrect to help model learn

### 🔗 Backend API

- RESTful API endpoints for predictions and feedback
- MongoDB database for transaction history and feedback tracking
- JWT authentication support for user-specific predictions
- Real-time model retraining endpoints

### 📱 Responsive Design

- Mobile-friendly interface
- Works on desktop, tablet, and mobile devices
- Smooth animations and transitions
- Consistent Tailwind CSS theme

---

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- Python 3.8+
- MongoDB
- npm or yarn

### Installation

1. **Install Python Dependencies** (Backend)

```bash
cd Backend
pip install -r requirements.txt
```

2. **Install Frontend Dependencies**

```bash
cd Frontend
npm install
```

3. **Install Backend Dependencies**

```bash
cd Backend
npm install
```

4. **Setup Environment** (Backend/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/upi_fraud_detection
JWT_SECRET=your_secret_key_here
DB_NAME=upi_fraud_detection
```

5. **Start MongoDB**

```bash
mongod
```

6. **Start Backend Server**

```bash
cd Backend
npm run server
```

7. **Start Frontend Dev Server** (new terminal)

```bash
cd Frontend
npm run dev
```

8. **Open Browser**

- Navigate to: http://localhost:5173
- Click "Fraud Detector" in navigation

---

## 📊 How It Works

### Prediction Flow

1. User inputs or selects a transaction
2. Features sent to backend API
3. Python ML model analyzes features
4. Returns fraud probability (0-100%)
5. Result displayed with visual indicators

### Learning Flow

1. User marks prediction as wrong
2. Submits correct label
3. Backend retrains model with feedback
4. Model accuracy improves
5. Statistics update in real-time

### Transaction Features Analyzed

- **Amount**: Transaction value in rupees
- **Time of Day**: Hour (0-23) when transaction occurred
- **Merchant Category**: Type of merchant (0-10)
- **Location Risk**: Risk level based on location (0-1)

---

## 🏗️ Tech Stack

### Frontend

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Lucide React** - Icons
- **React Icons** - Additional icons

### Backend

- **Node.js + Express** - Server framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

### Machine Learning

- **scikit-learn** - SGDClassifier
- **NumPy** - Numerical computations
- **Python** - ML implementation

---

## 📁 Project Structure

```
UPI_Fraud_detection/
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Signup.jsx
│   │   │   │   └── AuthLayout.jsx
│   │   │   └── FraudDetector/
│   │   │       ├── FraudDetectorPage.jsx
│   │   │       ├── SampleDataViewer.jsx
│   │   │       ├── TransactionInputForm.jsx
│   │   │       ├── PredictionResult.jsx
│   │   │       └── FeedbackWidget.jsx
│   │   ├── componennts/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── models/
│   │   ├── fraudModel.py          (ML Model)
│   │   ├── fraudModel_runner.py   (Python Runner)
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   └── ModelFeedback.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── fraud.js
│   ├── config/
│   │   └── db.js
│   ├── utils/
│   │   └── fraudDetection.js
│   ├── middleware.js/
│   │   └── index.js
│   ├── server.js
│   ├── package.json
│   ├── requirements.txt
│   └── .env
│
├── README.md
└── SETUP_GUIDE.md
```

---

## 🔌 API Endpoints

### Public Endpoints

**GET /api/fraud/sample-data**

- Returns 5 sample transactions for demo

**POST /api/fraud/predict**

- Predicts fraud for a transaction
- Body: `{ amount, time_of_day, merchant_category, location_risk }`
- Returns: `{ fraud_probability, is_fraud, confidence }`

**POST /api/fraud/feedback**

- Submits user feedback to retrain model
- Body: `{ transactionId, correct_label }`
- Returns: Confirmation and model status

**GET /api/fraud/model-stats**

- Returns model performance statistics
- Returns: `{ total_transactions, accuracy_percentage, fraud_detected_count, ... }`

### Authentication Endpoints

**POST /api/auth/register**

- Register new user
- Body: `{ name, email, password }`

**POST /api/auth/login**

- Login user
- Body: `{ email, password }`

### Protected Endpoints

**GET /api/fraud/history/:userId**

- Get user's prediction history (requires JWT)

---

## 🧪 Testing

### Test Safe Transaction

```json
{
  "amount": 5000,
  "time_of_day": 14,
  "merchant_category": 0,
  "location_risk": 0.2
}
```

Expected: Fraud Probability < 40% (Green - Safe)

### Test Fraudulent Transaction

```json
{
  "amount": 45000,
  "time_of_day": 2,
  "merchant_category": 8,
  "location_risk": 0.9
}
```

Expected: Fraud Probability > 70% (Red - Fraud)

### Test Model Learning

1. Get prediction with high fraud probability
2. Mark as incorrect (it's actually safe)
3. Submit feedback
4. Enter similar transaction
5. Observe: Probability decreases (model learned!)

---

## 🐛 Troubleshooting

### Python Dependencies

```bash
pip install -r Backend/requirements.txt
```

### Frontend Dependencies

```bash
cd Frontend && npm install
```

### MongoDB Connection

- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in .env file
- Try MongoDB Atlas for cloud database

### Port Already in Use

- Change PORT in .env file
- Or kill process using the port

---

## 📝 Environment Variables

Create `.env` file in Backend folder:

```
# Server
PORT=5000

# Database
MONGO_URI=mongodb://localhost:27017/upi_fraud_detection
DB_NAME=upi_fraud_detection

# JWT
JWT_SECRET=your_very_secure_secret_key_change_this

# Frontend (in Frontend .env if needed)
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Use Cases

1. **Transaction Verification** - Users can check if their UPI transaction is likely fraudulent
2. **Real-Time Detection** - Merchants can integrate API to flag suspicious transactions
3. **Model Training** - Feedback system trains model on real transaction data
4. **Risk Assessment** - Provides confidence scores for fraud probability

---

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Email validation
- Input validation with express-validator
- CORS protection
- MongoDB injection protection via Mongoose

---

## 📊 Model Performance

The SGDClassifier model:

- **Trains incrementally** on new feedback (no full retrain needed)
- **Adapts to patterns** as more transactions are marked
- **Provides confidence scores** for uncertainty quantification
- **Scales efficiently** with partial fit method

Monitor accuracy on the model statistics dashboard.

---

## 🚀 Deployment

For production:

1. Use environment variables from secure vault
2. Deploy backend to Node.js host (Heroku, AWS, etc.)
3. Deploy Python model alongside backend
4. Deploy frontend to CDN (Vercel, Netlify, etc.)
5. Use MongoDB Atlas for database
6. Enable HTTPS
7. Add rate limiting for API endpoints

---

## 📚 Documentation

- **SETUP_GUIDE.md** - Detailed setup and installation instructions
- **API Documentation** - Endpoint details in SETUP_GUIDE.md
- **Code Comments** - Inline documentation in source files

---

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

Created as a full-stack UPI fraud detection demonstration project.

---

## 🎉 Features Roadmap

- [ ] Mobile app integration
- [ ] Advanced feature engineering
- [ ] Ensemble models (Random Forest, XGBoost)
- [ ] Real-time transaction streaming
- [ ] Merchant dashboard
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] SMS/Email alerts

---

**Start detecting fraud today! 🛡️**
