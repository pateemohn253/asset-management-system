# 🏗️ Architecture Documentation

## System Architecture Overview

ระบบนี้ออกแบบตามหลักการสถาปัตยกรรมแบบแยกชั้น (Layered Architecture) โดยแบ่งเป็น 2 ส่วนหลัก:

1. **Frontend**: React Application with Custom UI Library
2. **Backend**: Node.js/Express API with Service-Oriented Architecture

---

## 🎨 Frontend Architecture (Shared UI Concept)

### Principle: "No Direct MUI Imports in Pages"

```
┌─────────────────────────────────────────────────────┐
│                   Application Pages                  │
│         (AssetList.jsx, AssetDetail.jsx, etc.)      │
│                                                       │
│   ⚠️  Pages ONLY import from UI Core, NOT from MUI  │
└─────────────────────────────────────────────────────┘
                         ↓ uses
┌─────────────────────────────────────────────────────┐
│              UI Core Library (Custom)                │
│        (MyButton, MyCard, MyTable, etc.)            │
│                                                       │
│   🎨  Our custom design system with branding        │
└─────────────────────────────────────────────────────┘
                         ↓ wraps
┌─────────────────────────────────────────────────────┐
│                  Material UI (MUI)                   │
│          (Button, Card, Table, etc.)                │
│                                                       │
│   📦  Third-party UI library                        │
└─────────────────────────────────────────────────────┘
```

### Why This Approach?

#### 1. **Consistency**
```javascript
// Every button in the app looks the same
<MyButton>Submit</MyButton>
<MyButton>Cancel</MyButton>
<MyButton>Delete</MyButton>
// All have the same padding, border-radius, font-weight, etc.
```

#### 2. **Maintainability**
```javascript
// Want to change ALL buttons? Edit ONE file:
// ui-core/MyButton.jsx

// Change from:
borderRadius: '8px'
// To:
borderRadius: '12px'

// ✅ All buttons updated instantly!
```

#### 3. **Flexibility**
```javascript
// Want to switch from MUI to Chakra UI?
// Only change ui-core files, NOT every page!

// Before (ui-core/MyButton.jsx):
import { Button as MuiButton } from '@mui/material';

// After (ui-core/MyButton.jsx):
import { Button as ChakraButton } from '@chakra-ui/react';

// ✅ Pages don't need ANY changes!
```

### Component Hierarchy

```
App.jsx (Router)
  └─ AssetList.jsx (Page)
      ├─ MyCard (UI Core)
      │   └─ MUI Card (MUI)
      ├─ MyButton (UI Core)
      │   └─ MUI Button (MUI)
      └─ MyTable (UI Core)
          └─ MUI Table (MUI)
```

### File Structure Explained

```
frontend/src/
│
├── ui-core/                    # 🎨 THE BARRIER
│   ├── MyButton.jsx           # Custom button (wraps MUI Button)
│   ├── MyCard.jsx             # Custom card (wraps MUI Card)
│   ├── MyTable.jsx            # Custom table (wraps MUI Table)
│   └── index.js               # Export all (single import point)
│
├── pages/                      # 📄 APPLICATION PAGES
│   └── AssetList.jsx          # ✅ Imports from ui-core ONLY
│                              # ❌ NO MUI imports here!
│
├── services/                   # 🔌 API COMMUNICATION
│   └── api.js                 # Axios calls to backend
│
├── App.js                      # Main app component
└── index.js                    # Entry point
```

---

## 🔧 Backend Architecture (Service-Oriented)

### Principle: "Controllers Delegate, Services Execute"

```
┌─────────────────────────────────────────────────────┐
│                   HTTP Request                       │
│              (GET /api/assets)                      │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│                   Routes Layer                       │
│              (assetRoutes.js)                       │
│   📍 Maps URLs to controller methods               │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│                 Controller Layer                     │
│             (AssetController.js)                    │
│   🎮 Handles HTTP requests/responses                │
│   ⚠️  NO BUSINESS LOGIC HERE!                       │
│   ✅ Only delegates to services                     │
└─────────────────────────────────────────────────────┘
                         ↓ calls
┌─────────────────────────────────────────────────────┐
│                  Service Layer                       │
│    (AssetService, DepreciationService, AIService)   │
│   🎯 ALL BUSINESS LOGIC LIVES HERE                  │
│   ✅ Independent, testable, reusable                │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│                   Data Layer                         │
│          (Database / In-Memory Store)               │
└─────────────────────────────────────────────────────┘
```

### Why This Approach?

#### 1. **Separation of Concerns**

**Controller** (AssetController.js):
```javascript
// ✅ GOOD: Controller just handles HTTP
async createAsset(req, res) {
  try {
    const asset = assetService.createAsset(req.body);
    res.status(201).json(asset);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
```

**Service** (AssetService.js):
```javascript
// ✅ GOOD: Service handles business logic
createAsset(data) {
  // Validate
  if (!data.code || !data.name) {
    throw new Error('Required fields missing');
  }
  
  // Calculate depreciation
  const depreciation = depreciationService.calculate(...);
  
  // Create asset
  const asset = {
    id: this.nextId++,
    ...data,
    depreciation
  };
  
  this.assets.push(asset);
  return asset;
}
```

❌ **BAD Example** (Logic in Controller):
```javascript
// ❌ DON'T DO THIS!
async createAsset(req, res) {
  // ❌ Validation in controller
  if (!req.body.code) {
    return res.status(400).json({ error: 'Code required' });
  }
  
  // ❌ Calculation in controller
  const depreciation = (req.body.price - 0) / req.body.life;
  
  // ❌ Direct database access in controller
  const asset = await db.insert({ ...req.body, depreciation });
  
  res.json(asset);
}
```

#### 2. **Testability**

**Service Testing** (Easy):
```javascript
// Test service directly - no HTTP mocking needed!
test('should create asset with depreciation', () => {
  const asset = assetService.createAsset({
    code: 'TEST-001',
    name: 'Test Asset',
    purchasePrice: 100000,
    usefulLife: 5
  });
  
  expect(asset.id).toBeDefined();
  expect(asset.depreciation).toBeDefined();
});
```

**Controller Testing** (If logic was in controller):
```javascript
// ❌ Would need to mock HTTP request/response
const req = { body: { ... } };
const res = { json: jest.fn(), status: jest.fn() };
await controller.createAsset(req, res);
expect(res.json).toHaveBeenCalledWith(...);
```

#### 3. **Reusability**

Services can be called from multiple places:
```javascript
// From HTTP endpoint
app.post('/api/assets', (req, res) => {
  const asset = assetService.createAsset(req.body);
  res.json(asset);
});

// From scheduled job
cron.schedule('0 0 * * *', () => {
  const assets = assetService.getAllAssets();
  generateReport(assets);
});

// From another service
class ReportService {
  generateMonthlyReport() {
    const assets = assetService.getAllAssets();
    // ...
  }
}
```

### Service Layer Design

#### Independent Services

```javascript
// DepreciationService - PURE, NO DEPENDENCIES
class DepreciationService {
  calculateAnnual(price, life) {
    return price / life;
  }
}

// AssetService - Uses DepreciationService
class AssetService {
  constructor() {
    this.depreciationService = require('./DepreciationService');
  }
  
  createAsset(data) {
    const depreciation = this.depreciationService.calculateAnnual(
      data.price,
      data.life
    );
    // ...
  }
}

// AIService - Uses External API
class AIService {
  async categorize(name) {
    const response = await anthropicAPI.call(...);
    return response.category;
  }
}
```

### File Structure Explained

```
backend/
│
├── services/                      # 🎯 CORE BUSINESS LOGIC
│   ├── DepreciationService.js    # ⭐ INDEPENDENT MODULE
│   │                             # Can be used anywhere
│   │                             # No dependencies
│   │                             # Fully testable
│   │
│   ├── AssetService.js           # Asset management logic
│   │                             # Uses DepreciationService
│   │
│   └── AIService.js              # AI categorization
│                                 # Uses Claude API
│
├── controllers/                   # 🎮 HTTP HANDLERS
│   └── AssetController.js        # ⚠️ NO LOGIC!
│                                 # Only delegates to services
│
├── routes/                        # 🛣️ URL MAPPING
│   └── assetRoutes.js            # Maps URLs to controllers
│
├── tests/                         # 🧪 UNIT TESTS
│   └── DepreciationService.test.js
│
└── server.js                      # 🚀 EXPRESS APP
```

---

## 🔄 Data Flow

### Creating an Asset (with AI Categorization)

```
1. User types asset name in Frontend
   "Notebook Dell Latitude 5420"
        ↓
2. Frontend debounces and calls API
   POST /api/assets/auto-categorize
   { assetName: "Notebook Dell Latitude 5420" }
        ↓
3. Route → Controller → AIService
   AIService.autoCategorize()
        ↓
4. AIService calls Claude API
   Claude analyzes: "Notebook Dell..." → "Computer"
        ↓
5. Response flows back to Frontend
   { category: "Computer" }
        ↓
6. Frontend auto-fills category field
   User sees: "✨ เลือกโดย AI"
        ↓
7. User submits form
   POST /api/assets
   { code, name, category, price, ... }
        ↓
8. Route → Controller → AssetService
   AssetService.createAsset()
        ↓
9. AssetService calls DepreciationService
   depreciation = DepreciationService.calculate(price, life)
        ↓
10. Asset saved with depreciation data
    { id, code, name, ..., depreciation }
        ↓
11. Response to Frontend
    Frontend shows success message
```

---

## 🧪 Testing Strategy

### Frontend Testing
```javascript
// Test custom components
describe('MyButton', () => {
  test('renders with correct styling', () => {
    render(<MyButton>Click</MyButton>);
    const button = screen.getByText('Click');
    expect(button).toHaveStyle('border-radius: 8px');
  });
});
```

### Backend Testing
```javascript
// Test services in isolation
describe('DepreciationService', () => {
  test('calculates annual depreciation', () => {
    const result = depreciationService.calculateAnnual(100000, 5);
    expect(result).toBe(20000);
  });
});

// Test service integration
describe('AssetService', () => {
  test('creates asset with depreciation', () => {
    const asset = assetService.createAsset({
      purchasePrice: 100000,
      usefulLife: 5
    });
    expect(asset.depreciation).toBeDefined();
    expect(asset.depreciation.annualDepreciation).toBe(20000);
  });
});
```

---

## 🎓 Design Patterns Used

### 1. **Adapter Pattern**
UI Core components adapt MUI to our needs
```javascript
// MyButton adapts MUI Button
const MyButton = (props) => (
  <MuiButton
    {...props}
    sx={{ borderRadius: '8px', ...props.sx }}
  />
);
```

### 2. **Service Layer Pattern**
Business logic separated from HTTP handling
```javascript
Controller → Service → Data
```

### 3. **Dependency Injection**
Services depend on other services
```javascript
class AssetService {
  constructor() {
    this.depreciationService = depreciationService;
  }
}
```

### 4. **Singleton Pattern**
Services exported as single instances
```javascript
module.exports = new DepreciationService();
```

---

## 📊 Scalability Considerations

### Current (MVP)
- In-memory data storage
- Single instance deployment
- Synchronous processing

### Future Enhancements
- PostgreSQL for persistence
- Redis for caching
- Message queue for async tasks
- Microservices architecture
- Load balancing

---

## 🔒 Security Considerations

### Current Implementation
- CORS enabled for frontend
- Input validation in services
- Error handling without exposing internals

### Production Recommendations
- Add authentication (JWT)
- Rate limiting
- Input sanitization
- SQL injection prevention
- XSS protection
- HTTPS only

---

## 📝 Summary

### Key Architectural Decisions

1. **UI Core Library**: Ensures consistency and maintainability
2. **Service Layer**: Separates business logic from HTTP handling
3. **Independent Services**: Enables testing and reusability
4. **AI Integration**: Enhances user experience with smart categorization

### Benefits

✅ **Maintainable**: Easy to update and fix bugs  
✅ **Testable**: Services can be tested in isolation  
✅ **Scalable**: Easy to add new features  
✅ **Consistent**: Uniform UI and behavior  
✅ **Flexible**: Easy to swap implementations  

---

**Note**: This architecture follows industry best practices and is designed for long-term maintainability and scalability.
