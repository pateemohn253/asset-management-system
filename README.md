# 🏢 Asset Management System (ระบบจัดการครุภัณฑ์)

ระบบติดตาม ตรวจสอบ และบริหารจัดการครุภัณฑ์ภายในหน่วยงาน พัฒนาตามข้อกำหนดสำหรับตำแหน่งนักวิชาการคอมพิวเตอร์

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [API Documentation](#api-documentation)
- [Key Design Concepts](#key-design-concepts)

---

## 🎯 Overview

ระบบนี้ได้รับการออกแบบตามหลักการ **Service-Oriented Architecture** และ **Shared UI Concept** โดยเน้นที่:

1. **Frontend**: การสร้าง UI Core Library ที่ Wrap Material UI Components
2. **Backend**: การแยก Business Logic เป็น Independent Services
3. **AI Integration**: การใช้ Claude API ในการจัดหมวดหมู่อัตโนมัติ

---

## ✨ Features

### 📱 Frontend Features
- ✅ Custom UI Components (MyButton, MyCard, MyTable) ที่ Wrap Material UI
- ✅ CRUD Operations สำหรับจัดการครุภัณฑ์
- ✅ ระบบค้นหาจาก: รหัส, ชื่อ, หรือผู้รับผิดชอบ
- ✅ Widget แสดงสรุปจำนวนครุภัณฑ์และมูลค่ารวม
- ✅ Grid Layout ที่สวยงามด้วย Material UI
- ✅ **AI Auto-Categorization**: เลือกหมวดหมู่อัตโนมัติเมื่อพิมพ์ชื่อครุภัณฑ์

### 🔧 Backend Features
- ✅ RESTful API with Express.js
- ✅ **Independent Service Layer** (ไม่มี Logic ใน Controller)
- ✅ **Depreciation Service**: คำนวณค่าเสื่อมแบบ Straight-Line
- ✅ Unit Tests สำหรับ Core Services
- ✅ Claude API Integration สำหรับ AI Categorization

---

## 🏗️ Architecture

### Frontend Architecture (Shared UI Concept)

```
src/
├── ui-core/              # 🎨 UI Core Library (Custom Design System)
│   ├── MyButton.jsx      # Wrapper for MUI Button
│   ├── MyCard.jsx        # Wrapper for MUI Card
│   ├── MyTable.jsx       # Wrapper for MUI Table
│   └── index.js          # Export all components
│
├── pages/                # 📄 Application Pages
│   └── AssetList.jsx     # Main asset management page
│                         # ⚠️ NO DIRECT MUI IMPORTS HERE!
│
└── services/             # 🔌 API Integration
    └── api.js            # API calls to backend
```

**Key Rule**: หน้า Page **ห้ามเรียกใช้** MUI Components โดยตรง ต้องใช้ผ่าน UI Core Library เท่านั้น

### Backend Architecture (Service-Oriented)

```
backend/
├── services/                    # 🎯 Core Business Logic
│   ├── DepreciationService.js  # ⭐ Independent depreciation calculations
│   ├── AssetService.js         # Asset management logic
│   └── AIService.js            # AI categorization logic
│
├── controllers/                 # 🎮 HTTP Request Handlers
│   └── AssetController.js      # Delegates to services (NO LOGIC!)
│
├── routes/                      # 🛣️ API Routes
│   └── assetRoutes.js          # Route definitions
│
└── server.js                    # 🚀 Express server
```

**Key Rule**: Controller **ห้ามมี** Business Logic ต้อง Delegate ไปที่ Service ทั้งหมด

---

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0
- **Material UI (MUI)** 5.14.20 - Wrapped in custom components
- **React Router** 6.20.0
- **Axios** - HTTP client

### Backend
- **Node.js** with **Express.js**
- **Anthropic Claude API** - AI auto-categorization
- **PostgreSQL** (ready for integration)
- **Jest** - Unit testing

---

## 📁 Project Structure

```
asset-management-system/
│
├── frontend/                    # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── ui-core/            # ⭐ Custom UI Library
│   │   │   ├── MyButton.jsx
│   │   │   ├── MyCard.jsx
│   │   │   ├── MyTable.jsx
│   │   │   └── index.js
│   │   ├── pages/
│   │   │   └── AssetList.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── backend/                     # Node.js Backend
    ├── services/               # ⭐ Independent Services
    │   ├── DepreciationService.js
    │   ├── AssetService.js
    │   └── AIService.js
    ├── controllers/
    │   └── AssetController.js
    ├── routes/
    │   └── assetRoutes.js
    ├── tests/
    │   └── DepreciationService.test.js
    ├── server.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Installation

### Prerequisites
- Node.js 16+ and npm
- Anthropic API Key (สำหรับ AI categorization)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Add your Anthropic API key to .env
# ANTHROPIC_API_KEY=your_api_key_here

# Start server
npm start

# Or with auto-reload
npm run dev
```

Backend จะรันที่: `http://localhost:3001`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
echo "REACT_APP_API_URL=http://localhost:3001/api" > .env

# Start development server
npm start
```

Frontend จะรันที่: `http://localhost:3000`

### Run Tests

```bash
cd backend
npm test
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### 1. Get All Assets
```http
GET /assets
```

**Response:**
```json
[
  {
    "id": 1,
    "code": "NB-001",
    "name": "Notebook Dell Latitude 5420",
    "category": "Computer",
    "purchaseDate": "2023-01-15",
    "purchasePrice": 35000,
    "responsiblePerson": "สมชาย ใจดี",
    "usefulLife": 5,
    "depreciation": {
      "purchasePrice": 35000,
      "annualDepreciation": 7000,
      "yearsElapsed": 2.04,
      "accumulatedDepreciation": 14280,
      "bookValue": 20720,
      "fullyDepreciated": false
    }
  }
]
```

#### 2. Get Asset by ID
```http
GET /assets/:id
```

#### 3. Create Asset
```http
POST /assets
Content-Type: application/json

{
  "code": "NB-002",
  "name": "MacBook Pro 16",
  "category": "Computer",
  "purchaseDate": "2024-01-15",
  "purchasePrice": 85000,
  "responsiblePerson": "สมศักดิ์ ทดสอบ",
  "usefulLife": 5
}
```

#### 4. Update Asset
```http
PUT /assets/:id
Content-Type: application/json

{
  "code": "NB-002",
  "name": "MacBook Pro 16 (Updated)",
  ...
}
```

#### 5. Delete Asset
```http
DELETE /assets/:id
```

#### 6. Search Assets
```http
GET /assets/search?q=notebook
```

#### 7. Get Summary
```http
GET /assets/summary
```

**Response:**
```json
{
  "totalAssets": 15,
  "totalValue": 450000
}
```

#### 8. Auto-Categorize with AI
```http
POST /assets/auto-categorize
Content-Type: application/json

{
  "assetName": "Notebook Dell Latitude"
}
```

**Response:**
```json
{
  "category": "Computer"
}
```

#### 9. Get Depreciation Schedule
```http
GET /assets/:id/depreciation-schedule
```

**Response:**
```json
[
  {
    "year": 1,
    "annualDepreciation": 7000,
    "accumulatedDepreciation": 7000,
    "bookValue": 28000
  },
  {
    "year": 2,
    "annualDepreciation": 7000,
    "accumulatedDepreciation": 14000,
    "bookValue": 21000
  },
  ...
]
```

---

## 🎓 Key Design Concepts

### 1. Shared UI Concept (Frontend)

**หลักการ**: ห้ามเรียกใช้ MUI Components โดยตรงในหน้า Page

❌ **ผิด**:
```jsx
// In AssetList.jsx
import { Button } from '@mui/material';

function AssetList() {
  return <Button>Click</Button>; // ❌ Direct MUI import
}
```

✅ **ถูก**:
```jsx
// In AssetList.jsx
import { MyButton } from '../ui-core';

function AssetList() {
  return <MyButton>Click</MyButton>; // ✅ Use UI Core
}
```

**ประโยชน์**:
- Consistency: สไตล์ที่เป็นมาตรฐานทั่วทั้งแอป
- Maintainability: แก้ไขที่เดียว ส่งผลทุกที่
- Flexibility: เปลี่ยน UI Library ได้ง่าย (MUI → Chakra, Ant Design)

### 2. Service-Oriented Architecture (Backend)

**หลักการ**: Controller ต้อง Delegate ทุก Logic ไปที่ Service

❌ **ผิด**:
```javascript
// In AssetController.js
async createAsset(req, res) {
  // ❌ Logic in controller
  const annualDep = (req.body.price - 0) / req.body.life;
  const asset = { ...req.body, depreciation: annualDep };
  // Save to DB...
}
```

✅ **ถูก**:
```javascript
// In AssetController.js
async createAsset(req, res) {
  // ✅ Delegate to service
  const asset = assetService.createAsset(req.body);
  res.json(asset);
}

// In AssetService.js
createAsset(data) {
  // All logic here
  const depreciation = depreciationService.calculate(...);
  return { ...data, depreciation };
}
```

**ประโยชน์**:
- Testability: Test Service แยกได้โดยไม่ต้องจำลอง HTTP
- Reusability: Service สามารถเรียกใช้จากหลายที่
- Maintainability: Business Logic รวมอยู่ที่เดียว

### 3. Independent Depreciation Service

**DepreciationService** เป็น **Pure Module** ที่:
- ไม่ depend บน Express, Database, หรือ External APIs
- สามารถ Unit Test ได้อย่างสมบูรณ์
- สามารถนำไปใช้ใน Project อื่นได้ทันที

```javascript
// Can be used anywhere
const depreciation = require('./services/DepreciationService');

const result = depreciation.calculateAnnualDepreciation(100000, 5);
// Returns: 20000
```

### 4. AI Auto-Categorization

เมื่อผู้ใช้พิมพ์ชื่อครุภัณฑ์ (เช่น "Notebook Dell Latitude"), ระบบจะ:

1. ส่งชื่อไปที่ Backend API
2. Backend เรียก Claude API ผ่าน `AIService`
3. Claude วิเคราะห์และคืนหมวดหมู่ (เช่น "Computer")
4. Frontend แสดงผลหมวดหมู่ที่แนะนำ

**Fallback**: หาก AI API ล้มเหลว จะใช้ Keyword Matching แทน

---

## 🧪 Testing

### Run Unit Tests
```bash
cd backend
npm test
```

### Test Coverage
```bash
npm test -- --coverage
```

**ตัวอย่าง Test**:
```javascript
test('should calculate annual depreciation correctly', () => {
  const result = depreciationService.calculateAnnualDepreciation(100000, 5);
  expect(result).toBe(20000); // 100,000 / 5 years = 20,000/year
});
```

---

## 📝 Notes for Examiner

### ✅ Requirements Met

#### Frontend (Shared UI Concept)
- ✅ สร้าง UI Core Library แยกเป็น Module (`/src/ui-core`)
- ✅ Wrap MUI Components: MyButton, MyCard, MyTable
- ✅ **ห้ามเรียก MUI โดยตรงในหน้า Page** (ดูได้ใน `AssetList.jsx`)

#### Backend (Service-Oriented Concept)
- ✅ แยก Core Services ออกจาก Controller
- ✅ **DepreciationService** เป็น Independent Module
- ✅ **ไม่มี Logic ใน Controller** - Delegate ทั้งหมด
- ✅ มี Unit Tests สำหรับ DepreciationService

#### Features
- ✅ Custom Components (MyButton, MyCard, MyTable)
- ✅ CRUD Operations (Create, Read, Update, Delete)
- ✅ Search ด้วย รหัส, ชื่อ, ผู้รับผิดชอบ
- ✅ Widget สรุปจำนวนและมูลค่า
- ✅ Grid Layout ที่สวยงาม
- ✅ **AI Auto-Categorization** ด้วย Claude API

---

## 🎯 Quick Start Summary

```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm start

# Terminal 3 - Tests
cd backend
npm test
```

**URLs:**
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- API Health: http://localhost:3001/health

---

## 📞 Support

สำหรับคำถามเกี่ยวกับโค้ด:
- ดู Comments ในโค้ดแต่ละไฟล์
- ดู Unit Tests เพื่อเข้าใจการใช้งาน Services
- ดู API Documentation ด้านบน

---

## 📄 License

This project is created for examination purposes.

---

**สร้างโดย**: ระบบนี้พัฒนาตามข้อกำหนดสำหรับแบบทดสอบตำแหน่งนักวิชาการคอมพิวเตอร์ ปี 2025
