# 🧪 Complete Testing Guide - API & Frontend Verification

## 🔧 Backend API Testing

### Using PowerShell/Terminal (curl alternative)

#### Test 1: Check API is Running

```powershell
Invoke-WebRequest -Uri "http://localhost:5000/" -Method GET
```

**Expected Response**: "API Running"

---

#### Test 2: Register New User

```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

**Expected Response**:

```json
{
  "success": true,
  "msg": "User registered successfully",
  "token": "eyJhbGciOi...",
  "user": {
    "id": "user_id_here",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

---

#### Test 3: Login User

```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

**Expected Response**:

```json
{
  "success": true,
  "msg": "User logged in successfully",
  "token": "eyJhbGciOi...",
  "user": {
    "id": "user_id_here",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

---

#### Test 4: Get User Profile (Authenticated)

```powershell
$token = "YOUR_JWT_TOKEN_HERE"

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/me" `
  -Method GET `
  -Headers @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
  }
```

**Expected Response**:

```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "Test User",
    "email": "test@example.com",
    "createdAt": "2024-05-21T...",
    "transactionCount": 0
  }
}
```

---

#### Test 5: Get Sample Transactions

```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/fraud/sample-data" `
  -Method GET `
  -Headers @{"Content-Type"="application/json"}
```

**Expected Response**:

```json
{
  "success": true,
  "data": [
    {
      "amount": 5000,
      "time_of_day": 10,
      "merchant_category": 2,
      "location_risk": 0.3
    },
    ...
  ]
}
```

---

#### Test 6: Predict Fraud

```powershell
$body = @{
    amount = 5000
    time_of_day = 10
    merchant_category = 2
    location_risk = 0.3
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/fraud/predict" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

**Expected Response**:

```json
{
  "success": true,
  "transactionId": "507f1f77bcf86cd799439011",
  "prediction": {
    "is_fraud": 0,
    "fraud_probability": 0.23,
    "confidence": 0.87
  }
}
```

---

#### Test 7: Submit Feedback

```powershell
$body = @{
    transactionId = "507f1f77bcf86cd799439011"
    correct_label = 0
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/fraud/feedback" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

**Expected Response**:

```json
{
  "success": true,
  "msg": "Feedback received and model updated"
}
```

---

#### Test 8: Get Model Statistics

```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/fraud/model-stats" `
  -Method GET
```

**Expected Response**:

```json
{
  "success": true,
  "statistics": {
    "total_transactions": 5,
    "transactions_with_feedback": 2,
    "correct_predictions": 2,
    "accuracy_percentage": 100,
    "fraud_detected_count": 1,
    "total_retraining_events": 2
  }
}
```

---

#### Test 9: Get Transaction History

```powershell
$token = "YOUR_JWT_TOKEN_HERE"
$userId = "USER_ID_HERE"

Invoke-WebRequest -Uri "http://localhost:5000/api/fraud/history/$userId" `
  -Method GET `
  -Headers @{
    "Authorization" = "Bearer $token"
  }
```

**Expected Response**:

```json
{
  "success": true,
  "total": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "amount": 5000,
      "time_of_day": 10,
      "merchant_category": 2,
      "location_risk": 0.3,
      "predicted_label": 0,
      "predicted_probability": 0.23
    }
  ]
}
```

---

## 🌐 Frontend Testing Checklist

### 1. Homepage

- [ ] Loads without errors
- [ ] All sections visible (Hero, Features, HowItWorks, etc.)
- [ ] Responsive on mobile and desktop
- [ ] "Get Started" and "Login" buttons visible in header

### 2. Registration Flow

- [ ] Click "Get Started" button
- [ ] Registration form displays
- [ ] Can enter name, email, password
- [ ] Form validation works (password min 6 chars)
- [ ] Submit button works
- [ ] Success redirects to fraud-detector
- [ ] User name appears in header

### 3. Login Flow

- [ ] Can access login page
- [ ] Enter valid credentials
- [ ] Login successful, redirects to fraud-detector
- [ ] Invalid credentials show error message
- [ ] User name appears in header after login

### 4. Header/Navigation

- [ ] When logged out: Shows "Get Started" + "Login" buttons
- [ ] When logged in: Shows username with profile dropdown
- [ ] Dropdown has: Profile + Logout options
- [ ] Navigation items work
- [ ] Mobile menu works

### 5. User Profile Page

- [ ] Access via username dropdown → "My Profile"
- [ ] Shows user avatar with first letter
- [ ] Displays user name and email
- [ ] Shows member since date
- [ ] Shows account status
- [ ] Displays statistics:
  - [ ] Total transactions
  - [ ] Fraud detected count
  - [ ] Safe transactions count
- [ ] Shows recent transactions table
- [ ] Logout button works from profile page

### 6. Fraud Detector Page

- [ ] Only accessible when logged in
- [ ] Redirects to login if not authenticated
- [ ] Sample data loads
- [ ] Can click "Check" on sample transactions
- [ ] Displays prediction results
- [ ] Shows feedback widget
- [ ] Can submit feedback
- [ ] Model stats display
- [ ] Can enter custom transaction data

### 7. Protected Routes

- [ ] /fraud-detector requires login ✅
- [ ] /profile requires login ✅
- [ ] Accessing while logged out redirects to /login ✅
- [ ] After login, both routes accessible ✅

### 8. Session Persistence

- [ ] After login, refresh page
- [ ] User still logged in (no redirect to login)
- [ ] User data persists
- [ ] Token stored in localStorage
- [ ] Close and reopen browser
- [ ] User still logged in

### 9. Logout

- [ ] Click username in header
- [ ] Click "Logout"
- [ ] Redirected to homepage
- [ ] User data cleared
- [ ] localStorage cleared
- [ ] Header shows login buttons again

### 10. Error Handling

- [ ] Wrong password shows error
- [ ] Invalid email shows error
- [ ] Network errors handled gracefully
- [ ] Loading states show
- [ ] API errors display properly

---

## 📊 Integration Testing

### Complete User Journey Test

1. **Start Fresh**
   - [ ] Clear browser cache/localStorage
   - [ ] Refresh page
   - [ ] Should be logged out

2. **Registration**
   - [ ] Click "Get Started"
   - [ ] Register with new account
   - [ ] Should redirect to fraud-detector
   - [ ] Header shows new user's name

3. **Use Fraud Detector**
   - [ ] Check sample transaction
   - [ ] Get prediction
   - [ ] Provide feedback
   - [ ] See updated stats

4. **Check Profile**
   - [ ] Click username → "My Profile"
   - [ ] See transaction history
   - [ ] See updated statistics
   - [ ] See user info

5. **Logout & Relogin**
   - [ ] Logout from profile
   - [ ] Try to access /profile → redirects to login
   - [ ] Login again with same credentials
   - [ ] Profile data still there

6. **Session Persistence**
   - [ ] Refresh page while logged in
   - [ ] Should still be logged in
   - [ ] User data in header correct

---

## ✅ Expected Test Results

### All Backend APIs

✅ Should respond within 2 seconds
✅ Should return proper JSON
✅ Should include success indicator
✅ Error messages should be descriptive

### All Frontend Pages

✅ Should load without console errors
✅ Should be responsive
✅ Should handle user interactions
✅ Should persist data correctly

### Authentication

✅ Tokens stored securely
✅ Sessions persist across refreshes
✅ Protected routes work correctly
✅ Logout clears all data

---

## 🎯 Performance Metrics to Monitor

1. **Page Load Time**: < 2 seconds
2. **API Response Time**: < 1 second
3. **Fraud Prediction**: < 3 seconds
4. **Profile Load**: < 2 seconds
5. **Transaction History Load**: < 2 seconds

---

## 📝 Log Locations

### Backend Logs

Terminal where `npm start` is running

### Frontend Logs

Browser Console (F12 → Console tab)

### Network Logs

Browser DevTools (F12 → Network tab)

---

## 🐛 Common Issues & Solutions

| Issue                   | Solution                                  |
| ----------------------- | ----------------------------------------- |
| CORS errors             | Check Backend server.js CORS config       |
| Token not saving        | Check localStorage in DevTools            |
| 404 on APIs             | Check Backend is running on port 5000     |
| Profile page blank      | Check user has transactions               |
| Can't login             | Check credentials, verify user registered |
| Predictions not working | Check Python models are available         |

---

## ✨ All Tests Passing Means:

✅ Authentication system works
✅ User profiles functional
✅ Transaction history tracks
✅ Fraud detection operational
✅ API integration complete
✅ Frontend-Backend communication working
✅ Protected routes secured
✅ Session management correct
✅ Error handling robust
✅ UI responsive and smooth

**Your application is production-ready! 🚀**
