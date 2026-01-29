# 🚀 Quick Start Guide

## Prerequisites

✅ Node.js 16 or higher  
✅ npm or yarn  
✅ Anthropic API Key (optional, for AI features)

---

## ⚡ 5-Minute Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# (Optional) Add your Anthropic API key to .env
# ANTHROPIC_API_KEY=sk-ant-...

# Start the server
npm start
```

**Expected Output:**
```
==================================================
🚀 Asset Management System API
==================================================
📡 Server running on http://localhost:3001
🏥 Health check: http://localhost:3001/health
📚 API Base: http://localhost:3001/api
==================================================
```

**Test it:** Open http://localhost:3001/health

---

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view asset-management-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**Open:** http://localhost:3000

---

## 🎯 Quick Feature Tour

### 1. View Assets
- Open http://localhost:3000
- See the summary cards showing total assets and value
- See the asset table with existing sample data

### 2. Add New Asset (with AI)
- Click "เพิ่มครุภัณฑ์" button
- Type an asset name (e.g., "Notebook Dell Latitude")
- Watch the category auto-fill with AI suggestion ✨
- Fill in other fields
- Click "เพิ่ม"

### 3. Search Assets
- Use the search box
- Try searching by:
  - Asset code: "NB-001"
  - Asset name: "Notebook"
  - Responsible person: "สมชาย"

### 4. Edit Asset
- Click the edit icon (pencil) on any row
- Modify fields
- Click "บันทึก"

### 5. Delete Asset
- Click the delete icon (trash) on any row
- Confirm deletion

---

## 🧪 Run Tests

```bash
# In backend directory
cd backend
npm test
```

**Expected Output:**
```
PASS  tests/DepreciationService.test.js
  DepreciationService
    calculateAnnualDepreciation
      ✓ should calculate annual depreciation correctly
      ✓ should handle salvage value
      ✓ should throw error for invalid purchase price
    ...

Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
```

---

## 📡 API Endpoints

### Health Check
```bash
curl http://localhost:3001/health
```

### Get All Assets
```bash
curl http://localhost:3001/api/assets
```

### Create Asset
```bash
curl -X POST http://localhost:3001/api/assets \
  -H "Content-Type: application/json" \
  -d '{
    "code": "NB-999",
    "name": "MacBook Pro",
    "category": "Computer",
    "purchaseDate": "2024-01-15",
    "purchasePrice": 85000,
    "responsiblePerson": "Test User",
    "usefulLife": 5
  }'
```

### Search Assets
```bash
curl http://localhost:3001/api/assets/search?q=notebook
```

### AI Auto-Categorize
```bash
curl -X POST http://localhost:3001/api/assets/auto-categorize \
  -H "Content-Type: application/json" \
  -d '{"assetName": "Notebook Dell Latitude"}'
```

---

## 🔧 Troubleshooting

### Backend won't start

**Problem:** Port 3001 already in use
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Solution:**
```bash
# Option 1: Kill the process using port 3001
# macOS/Linux:
lsof -ti:3001 | xargs kill -9

# Option 2: Change port in .env
echo "PORT=3002" >> .env
```

---

### Frontend won't start

**Problem:** Port 3000 already in use
```
? Something is already running on port 3000.
```

**Solution:** Press `Y` to run on different port, or:
```bash
# Kill process using port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

---

### AI Categorization not working

**Problem:** Category not auto-filling

**Solutions:**
1. Check if you added ANTHROPIC_API_KEY in backend/.env
2. Check backend console for errors
3. Verify your API key is valid at https://console.anthropic.com/

**Fallback:** The system will use keyword matching if AI fails

---

### CORS Error

**Problem:** Frontend can't connect to backend
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solution:** Make sure:
1. Backend is running on port 3001
2. Frontend .env has correct API URL:
```bash
REACT_APP_API_URL=http://localhost:3001/api
```

---

## 📁 Project Structure Overview

```
asset-management-system/
│
├── frontend/               # React App
│   ├── src/
│   │   ├── ui-core/       # ⭐ Custom UI Components (DO NOT skip!)
│   │   ├── pages/         # Application pages
│   │   └── services/      # API calls
│   └── package.json
│
└── backend/               # Express API
    ├── services/          # ⭐ Business Logic (Core!)
    ├── controllers/       # HTTP handlers
    ├── routes/            # API routes
    └── tests/             # Unit tests
```

---

## 🎓 Key Concepts to Understand

### 1. **UI Core Library** (Frontend)
- All pages import from `ui-core`, NOT from `@mui/material`
- Example: `import { MyButton } from '../ui-core'`

### 2. **Service Layer** (Backend)
- Controllers delegate to Services
- NO business logic in controllers
- Example: `assetService.createAsset(data)`

### 3. **Depreciation Service**
- Independent module for calculating depreciation
- Can be tested without any dependencies
- Used by AssetService

---

## 📊 Sample Data

The system starts with 3 sample assets:

1. **NB-001**: Notebook Dell Latitude 5420
   - Category: Computer
   - Price: ฿35,000
   - Useful Life: 5 years

2. **CH-001**: เก้าอี้สำนักงาน Herman Miller
   - Category: Office Furniture
   - Price: ฿15,000
   - Useful Life: 7 years

3. **PR-001**: เครื่องพิมพ์ HP LaserJet Pro
   - Category: Computer
   - Price: ฿12,000
   - Useful Life: 3 years

---

## 🚀 Next Steps

1. ✅ **Explore the Code**
   - Check `frontend/src/ui-core/` for custom components
   - Check `backend/services/` for business logic

2. ✅ **Read Documentation**
   - `README.md` - Full overview
   - `ARCHITECTURE.md` - Design decisions
   - `EXAMPLES.md` - Code examples

3. ✅ **Customize**
   - Add new custom components to ui-core
   - Add new services to backend/services
   - Add new API endpoints

4. ✅ **Deploy**
   - Frontend: Vercel, Netlify
   - Backend: Heroku, Railway, Render
   - Database: PostgreSQL on Heroku/Railway

---

## 📞 Need Help?

### Check Documentation
- README.md - Full project documentation
- ARCHITECTURE.md - Design patterns explained
- EXAMPLES.md - Code examples and best practices

### Common Issues
- Make sure both backend AND frontend are running
- Check console for errors
- Verify ports (3001 for backend, 3000 for frontend)

---

## ✨ Features Summary

✅ Custom UI Components (MyButton, MyCard, MyTable)  
✅ CRUD Operations (Create, Read, Update, Delete)  
✅ Search Functionality (Code, Name, Responsible Person)  
✅ Summary Widgets (Total Assets, Total Value)  
✅ AI Auto-Categorization (Claude API)  
✅ Depreciation Calculation (Straight-Line Method)  
✅ Service-Oriented Architecture  
✅ Unit Tests  
✅ Responsive Design  

---

**🎉 You're all set! Start exploring the Asset Management System!**

**Pro Tip:** Open the browser console (F12) and the backend terminal to see what's happening behind the scenes as you interact with the app.
