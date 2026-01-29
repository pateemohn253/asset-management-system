# 📚 Code Examples & Best Practices

## Table of Contents
- [Frontend Examples](#frontend-examples)
- [Backend Examples](#backend-examples)
- [Common Mistakes](#common-mistakes)
- [Best Practices](#best-practices)

---

## 🎨 Frontend Examples

### ✅ Correct: Using UI Core Library

```jsx
// ✅ CORRECT - AssetList.jsx
import React from 'react';
import { MyButton, MyCard, MyTable } from '../ui-core'; // ✅ Import from UI Core

function AssetList() {
  return (
    <div>
      {/* ✅ Use custom components */}
      <MyCard title="Assets">
        <MyTable data={assets} />
      </MyCard>
      
      <MyButton onClick={handleAdd}>
        Add Asset
      </MyButton>
    </div>
  );
}
```

### ❌ Incorrect: Direct MUI Usage

```jsx
// ❌ WRONG - AssetList.jsx
import React from 'react';
import { Button, Card } from '@mui/material'; // ❌ Direct MUI import

function AssetList() {
  return (
    <div>
      {/* ❌ Using MUI directly */}
      <Card>
        Content
      </Card>
      
      <Button onClick={handleAdd}>
        Add Asset
      </Button>
    </div>
  );
}
```

### 📝 Creating a New Custom Component

```jsx
// ui-core/MyTextField.jsx
import React from 'react';
import { TextField as MuiTextField } from '@mui/material';

/**
 * MyTextField - Custom text field component
 * Wraps Material UI TextField with custom styling
 */
const MyTextField = ({
  label,
  value,
  onChange,
  error,
  helperText,
  fullWidth = true,
  ...props
}) => {
  return (
    <MuiTextField
      label={label}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
        },
      }}
      {...props}
    />
  );
};

export default MyTextField;
```

Then export in `ui-core/index.js`:
```javascript
export { default as MyTextField } from './MyTextField';
```

Now use in pages:
```jsx
import { MyTextField } from '../ui-core';

<MyTextField 
  label="Asset Name"
  value={name}
  onChange={handleChange}
/>
```

---

## 🔧 Backend Examples

### ✅ Correct: Service-Oriented Architecture

```javascript
// ✅ CORRECT - AssetController.js
class AssetController {
  async createAsset(req, res) {
    try {
      // ✅ Delegate to service
      const asset = assetService.createAsset(req.body);
      res.status(201).json(asset);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
```

```javascript
// ✅ CORRECT - AssetService.js
class AssetService {
  createAsset(data) {
    // ✅ All logic in service
    
    // Validation
    this.validateAssetData(data);
    
    // Business logic
    const depreciation = depreciationService.calculateAccumulatedDepreciation(
      data.purchasePrice,
      data.purchaseDate,
      data.usefulLife
    );
    
    // Create asset
    const asset = {
      id: this.nextId++,
      ...data,
      depreciation
    };
    
    this.assets.push(asset);
    return asset;
  }
  
  validateAssetData(data) {
    if (!data.code) throw new Error('Code is required');
    if (!data.name) throw new Error('Name is required');
    if (data.purchasePrice <= 0) throw new Error('Price must be positive');
    // ... more validation
  }
}
```

### ❌ Incorrect: Logic in Controller

```javascript
// ❌ WRONG - AssetController.js
class AssetController {
  async createAsset(req, res) {
    // ❌ Validation in controller
    if (!req.body.code) {
      return res.status(400).json({ error: 'Code required' });
    }
    
    // ❌ Calculation in controller
    const annualDep = req.body.purchasePrice / req.body.usefulLife;
    const yearsElapsed = (new Date() - new Date(req.body.purchaseDate)) / 31536000000;
    const accumulatedDep = annualDep * yearsElapsed;
    
    // ❌ Direct data manipulation in controller
    const asset = {
      id: Date.now(),
      ...req.body,
      depreciation: {
        annual: annualDep,
        accumulated: accumulatedDep
      }
    };
    
    assets.push(asset);
    res.json(asset);
  }
}
```

### 📝 Creating a New Service

```javascript
// services/ReportService.js

/**
 * Report Service
 * 
 * Handles report generation logic
 */
class ReportService {
  constructor() {
    this.assetService = require('./AssetService');
    this.depreciationService = require('./DepreciationService');
  }
  
  /**
   * Generate monthly depreciation report
   */
  generateMonthlyReport(year, month) {
    const assets = this.assetService.getAllAssets();
    
    const report = assets.map(asset => {
      const depreciation = this.depreciationService.calculateAccumulatedDepreciation(
        asset.purchasePrice,
        asset.purchaseDate,
        asset.usefulLife,
        new Date(year, month, 1)
      );
      
      return {
        code: asset.code,
        name: asset.name,
        bookValue: depreciation.bookValue,
        accumulated: depreciation.accumulatedDepreciation
      };
    });
    
    return {
      year,
      month,
      assets: report,
      totalBookValue: report.reduce((sum, a) => sum + a.bookValue, 0)
    };
  }
}

module.exports = new ReportService();
```

Then use in controller:
```javascript
// controllers/ReportController.js
class ReportController {
  async getMonthlyReport(req, res) {
    try {
      const { year, month } = req.query;
      const report = reportService.generateMonthlyReport(year, month);
      res.json(report);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
```

---

## ❌ Common Mistakes

### Mistake 1: Mixing MUI with Custom Components

```jsx
// ❌ WRONG
import { MyButton } from '../ui-core';
import { TextField } from '@mui/material'; // ❌ Mixing!

function Form() {
  return (
    <>
      <TextField label="Name" /> {/* ❌ Direct MUI */}
      <MyButton>Submit</MyButton> {/* ✅ Custom */}
    </>
  );
}
```

```jsx
// ✅ CORRECT
import { MyButton, MyTextField } from '../ui-core';

function Form() {
  return (
    <>
      <MyTextField label="Name" /> {/* ✅ All custom */}
      <MyButton>Submit</MyButton> {/* ✅ All custom */}
    </>
  );
}
```

### Mistake 2: Business Logic in Controllers

```javascript
// ❌ WRONG
async deleteAsset(req, res) {
  // ❌ Finding in controller
  const index = assets.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Not found' });
  }
  
  // ❌ Deleting in controller
  assets.splice(index, 1);
  res.json({ success: true });
}
```

```javascript
// ✅ CORRECT
async deleteAsset(req, res) {
  try {
    // ✅ Delegate to service
    const result = assetService.deleteAsset(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
}
```

### Mistake 3: Tightly Coupled Services

```javascript
// ❌ WRONG
class AssetService {
  createAsset(data) {
    // ❌ Directly using calculation formula
    const annual = data.price / data.life;
    const years = (Date.now() - new Date(data.date)) / 31536000000;
    const accumulated = annual * years;
    // ...
  }
}
```

```javascript
// ✅ CORRECT
class AssetService {
  createAsset(data) {
    // ✅ Use DepreciationService
    const depreciation = depreciationService.calculateAccumulatedDepreciation(
      data.purchasePrice,
      data.purchaseDate,
      data.usefulLife
    );
    // ...
  }
}
```

---

## ✅ Best Practices

### Frontend Best Practices

#### 1. Component Organization

```
ui-core/
├── buttons/
│   ├── MyButton.jsx
│   └── MyIconButton.jsx
├── cards/
│   ├── MyCard.jsx
│   └── MyStatCard.jsx
├── tables/
│   └── MyTable.jsx
└── index.js (exports all)
```

#### 2. Prop Types & Default Values

```jsx
const MyButton = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  ...props
}) => {
  // Component implementation
};

// Add PropTypes for validation
MyButton.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['contained', 'outlined', 'text']),
  color: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
};
```

#### 3. Custom Hooks

```javascript
// hooks/useAssets.js
import { useState, useEffect } from 'react';
import { assetService } from '../services/api';

export function useAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    loadAssets();
  }, []);
  
  const loadAssets = async () => {
    try {
      setLoading(true);
      const data = await assetService.getAllAssets();
      setAssets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  return { assets, loading, error, reload: loadAssets };
}

// Usage in component:
function AssetList() {
  const { assets, loading, error } = useAssets();
  
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  
  return <MyTable data={assets} />;
}
```

### Backend Best Practices

#### 1. Error Handling

```javascript
// utils/errors.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404);
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}

// Usage in service:
class AssetService {
  getAssetById(id) {
    const asset = this.assets.find(a => a.id === id);
    if (!asset) {
      throw new NotFoundError(`Asset with id ${id} not found`);
    }
    return asset;
  }
}

// Error handling middleware:
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal server error';
  
  res.status(statusCode).json({
    status: 'error',
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});
```

#### 2. Input Validation

```javascript
// services/ValidationService.js
class ValidationService {
  validateAssetInput(data) {
    const errors = [];
    
    if (!data.code || data.code.trim() === '') {
      errors.push('Asset code is required');
    }
    
    if (!data.name || data.name.trim() === '') {
      errors.push('Asset name is required');
    }
    
    if (!data.purchasePrice || data.purchasePrice <= 0) {
      errors.push('Purchase price must be greater than 0');
    }
    
    if (!data.usefulLife || data.usefulLife <= 0) {
      errors.push('Useful life must be greater than 0');
    }
    
    if (errors.length > 0) {
      throw new ValidationError(errors.join(', '));
    }
    
    return true;
  }
}

// Usage:
class AssetService {
  createAsset(data) {
    validationService.validateAssetInput(data);
    // ... proceed with creation
  }
}
```

#### 3. Service Modularity

```javascript
// services/index.js (Service Registry)
module.exports = {
  assetService: require('./AssetService'),
  depreciationService: require('./DepreciationService'),
  aiService: require('./AIService'),
  reportService: require('./ReportService'),
  validationService: require('./ValidationService'),
};

// Usage:
const { assetService, reportService } = require('../services');
```

#### 4. Logging

```javascript
// utils/logger.js
const logger = {
  info: (message, data = {}) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`, data);
  },
  error: (message, error = {}) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
  },
  debug: (message, data = {}) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`, data);
    }
  },
};

// Usage:
class AssetService {
  createAsset(data) {
    logger.info('Creating new asset', { code: data.code });
    
    try {
      const asset = // ... create asset
      logger.info('Asset created successfully', { id: asset.id });
      return asset;
    } catch (error) {
      logger.error('Failed to create asset', error);
      throw error;
    }
  }
}
```

---

## 🧪 Testing Examples

### Frontend Testing

```javascript
// MyButton.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import MyButton from '../ui-core/MyButton';

describe('MyButton', () => {
  test('renders correctly', () => {
    render(<MyButton>Click Me</MyButton>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });
  
  test('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<MyButton onClick={handleClick}>Click</MyButton>);
    
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
  
  test('is disabled when disabled prop is true', () => {
    render(<MyButton disabled>Click</MyButton>);
    expect(screen.getByText('Click')).toBeDisabled();
  });
});
```

### Backend Testing

```javascript
// AssetService.test.js
const assetService = require('../services/AssetService');

describe('AssetService', () => {
  beforeEach(() => {
    // Reset service state
    assetService.assets = [];
    assetService.nextId = 1;
  });
  
  test('creates asset with correct data', () => {
    const assetData = {
      code: 'TEST-001',
      name: 'Test Asset',
      category: 'Computer',
      purchaseDate: '2024-01-01',
      purchasePrice: 50000,
      responsiblePerson: 'John Doe',
      usefulLife: 5
    };
    
    const asset = assetService.createAsset(assetData);
    
    expect(asset.id).toBe(1);
    expect(asset.code).toBe('TEST-001');
    expect(asset.depreciation).toBeDefined();
  });
  
  test('throws error for invalid data', () => {
    expect(() => {
      assetService.createAsset({ code: '' });
    }).toThrow();
  });
  
  test('searches assets correctly', () => {
    assetService.createAsset({ code: 'NB-001', name: 'Notebook' });
    assetService.createAsset({ code: 'CH-001', name: 'Chair' });
    
    const results = assetService.searchAssets('notebook');
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe('Notebook');
  });
});
```

---

## 📊 Performance Tips

### Frontend

```javascript
// Use React.memo for expensive components
const MyTable = React.memo(({ data, onEdit, onDelete }) => {
  // Component implementation
}, (prevProps, nextProps) => {
  // Only re-render if data changed
  return prevProps.data === nextProps.data;
});

// Use useCallback for event handlers
const handleEdit = useCallback((asset) => {
  // Handle edit
}, [dependencies]);

// Use useMemo for expensive calculations
const sortedAssets = useMemo(() => {
  return assets.sort((a, b) => a.name.localeCompare(b.name));
}, [assets]);
```

### Backend

```javascript
// Add caching
const cache = new Map();

class AssetService {
  getSummary() {
    const cacheKey = 'summary';
    
    if (cache.has(cacheKey)) {
      return cache.get(cacheKey);
    }
    
    const summary = {
      totalAssets: this.assets.length,
      totalValue: this.calculateTotalValue()
    };
    
    cache.set(cacheKey, summary);
    setTimeout(() => cache.delete(cacheKey), 60000); // Cache for 1 minute
    
    return summary;
  }
}
```

---

## 🎓 Summary

### Key Takeaways

1. **Always use UI Core components** in pages, never MUI directly
2. **Keep controllers thin** - delegate all logic to services
3. **Make services independent** - easy to test and reuse
4. **Write tests** for services and components
5. **Handle errors properly** - use custom error classes
6. **Validate input** - in services, not controllers
7. **Log important events** - helps with debugging
8. **Use TypeScript** (optional) - for better type safety

---

**Remember**: Clean code is not written by following rules, but by caring about the craft! 🎨
