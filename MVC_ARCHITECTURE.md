# MVC Architecture Documentation

## 📐 Backend Architecture - MVC Pattern

This backend follows the **MVC (Model-View-Controller)** architectural pattern.

---

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── models/          # M - Models (Data layer)
│   │   └── ActivityRule.js
│   ├── controllers/     # C - Controllers (Business logic layer)
│   │   ├── rulesController.js
│   │   └── weatherController.js
│   ├── routes/          # V - Routes (Routing layer - API endpoints)
│   │   ├── rules.js
│   │   └── weather.js
│   ├── data/            # Data sources
│   │   └── mockWeatherData.js
│   └── utils/           # Utility functions
│       └── seedRules.js
└── server.js            # Application entry point
```

---

## 📦 MVC Components

### 1. Models (M) - Data Layer
**Location:** `src/models/`

**Purpose:** 
- Define database schemas
- Handle database operations
- Represent data structure

**Files:**
- `ActivityRule.js` - Mongoose model for activity rules

**Example:**
```javascript
const ActivityRule = mongoose.model('ActivityRule', activityRuleSchema);
```

---

### 2. Controllers (C) - Business Logic Layer
**Location:** `src/controllers/`

**Purpose:**
- Handle business logic
- Process requests
- Interact with models
- Return responses

**Files:**
- `rulesController.js` - Handles all activity rule operations
  - `getAllRules()` - Get all rules
  - `getRuleById()` - Get single rule
  - `createRule()` - Create new rule
  - `updateRule()` - Update rule
  - `deleteRule()` - Delete rule

- `weatherController.js` - Handles weather and suggestion logic
  - `getWeatherAndSuggestion()` - Get weather data and activity suggestion

**Example:**
```javascript
const getAllRules = async (req, res) => {
  try {
    const rules = await ActivityRule.find({});
    res.status(200).json({
      success: true,
      count: rules.length,
      data: rules
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
```

---

### 3. Routes (V) - Routing Layer
**Location:** `src/routes/`

**Purpose:**
- Define API endpoints
- Map URLs to controllers
- Handle HTTP methods (GET, POST, PUT, DELETE)
- **Routes should be thin** - only routing, no business logic

**Files:**
- `rules.js` - Activity rules routes
- `weather.js` - Weather routes

**Example:**
```javascript
const router = express.Router();
const { getAllRules } = require('../controllers/rulesController');

// Route only handles routing, controller handles business logic
router.get('/', getAllRules);
```

---

## 🔄 Request Flow (MVC Pattern)

```
Client Request
    ↓
Routes (routes/rules.js)
    ↓
Controllers (controllers/rulesController.js)
    ↓
Models (models/ActivityRule.js)
    ↓
Database (MongoDB)
    ↓
Models (returns data)
    ↓
Controllers (processes data, returns response)
    ↓
Routes (sends response)
    ↓
Client Response
```

---

## 📋 Example: Getting All Rules

### 1. Client sends request:
```
GET /api/rules
```

### 2. Route receives request:
```javascript
// routes/rules.js
router.get('/', getAllRules);
```

### 3. Controller handles business logic:
```javascript
// controllers/rulesController.js
const getAllRules = async (req, res) => {
  const rules = await ActivityRule.find({}); // Model operation
  res.json({ success: true, data: rules });  // Return response
};
```

### 4. Model interacts with database:
```javascript
// models/ActivityRule.js
ActivityRule.find({}) // Mongoose query to MongoDB
```

### 5. Response sent to client:
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

---

## ✅ MVC Benefits

1. **Separation of Concerns**
   - Models: Data operations
   - Controllers: Business logic
   - Routes: Routing only

2. **Maintainability**
   - Easy to find and update code
   - Clear structure

3. **Scalability**
   - Easy to add new features
   - Organized codebase

4. **Testability**
   - Each layer can be tested independently
   - Clear dependencies

5. **Reusability**
   - Controllers can be reused
   - Models can be shared

---

## 🎯 MVC Principles Applied

### ✅ Single Responsibility Principle
- Each file has one responsibility
- Models: Data
- Controllers: Logic
- Routes: Routing

### ✅ Separation of Concerns
- Business logic in controllers
- Data access in models
- Routing in routes

### ✅ DRY (Don't Repeat Yourself)
- Controllers handle common patterns
- Models provide reusable data operations

---

## 📝 Response Format

All API responses follow a consistent format:

### Success Response:
```json
{
  "success": true,
  "data": { ... },
  "count": 5  // optional
}
```

### Error Response:
```json
{
  "success": false,
  "error": "Error message"
}
```

---

## 🔧 Adding New Features

To add a new feature following MVC:

1. **Create/Update Model** (if needed)
   - Add schema in `models/`

2. **Create Controller**
   - Add business logic in `controllers/`

3. **Create Route**
   - Add endpoint in `routes/`
   - Map to controller function

4. **Update server.js**
   - Register new route

---

## 📚 File Responsibilities

### Models (`src/models/`)
- Define schemas
- Database operations
- Data validation

### Controllers (`src/controllers/`)
- Request processing
- Business logic
- Error handling
- Response formatting

### Routes (`src/routes/`)
- URL mapping
- HTTP method handling
- Controller function calls

### Data (`src/data/`)
- External data sources
- Mock data
- Data utilities

### Utils (`src/utils/`)
- Helper functions
- Seed scripts
- Utilities

---

## 🎓 Best Practices

1. **Keep routes thin**
   - Only routing logic
   - No business logic

2. **Controllers handle logic**
   - All business logic in controllers
   - Controllers call models

3. **Models handle data**
   - Database operations only
   - No business logic

4. **Consistent responses**
   - Use success/error format
   - Proper status codes

5. **Error handling**
   - Try-catch in controllers
   - Proper error messages

---

## 📖 References

- [MVC Pattern](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93controller)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

**This architecture ensures clean, maintainable, and scalable code! 🚀**

