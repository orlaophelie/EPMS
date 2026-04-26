# EPMS Frontend - Study Guide

## Overview
EPMS (Employee Performance Management System) is a React + Vite app for managing employees, departments, and salaries.

---

## File Structure

```
src/
├── api.js              → Centralized API client (fetch wrapper)
├── config.js           → Entity configuration (fields for each entity)
├── App.jsx             → Router setup
├── main.jsx            → React entry point
└── components/
    ├── Login.jsx       → Authentication page
    ├── Dashboard.jsx   → Main menu
    ├── ManagePage.jsx  → CRUD operations
    └── PrivateRoute.jsx → Route protection
```

---

## Key Concepts

### 1. **api.js** - Centralized API Client
- Wraps `fetch` API with consistent error handling
- All methods return Promises that resolve to JSON
- Base URL: `http://localhost:5000/api`
- Methods: `get()`, `post()`, `put()`, `delete()`

```javascript
// Usage example
const employees = await api.get('/employees');
await api.post('/employees', { name: 'John' });
```

### 2. **config.js** - Configuration
- Defines entity types and their fields
- Used by `ManagePage.jsx` to dynamically render forms
- Easy to add new entities without code changes

```javascript
config = {
  employees: { fields: ['name', 'email', 'department', 'position'] },
  departments: { fields: ['name', 'description'] },
  salaries: { fields: ['employee', 'amount', 'month'] }
}
```

### 3. **Login.jsx** - Authentication
- Username + password authentication
- Input validation and error messages
- Demo credentials: `admin` / `password`
- Responsive design with Tailwind CSS

### 4. **Dashboard.jsx** - Main Menu
- Shows all entities from `config.js`
- Links to management pages
- Displays logged-in user
- Logout button clears session

### 5. **ManagePage.jsx** - CRUD Operations
- Reusable for all entities (employees, departments, salaries)
- Gets entity and fields from URL params + config
- Features:
  - List all items
  - Add new item
  - Edit item
  - Delete item (with confirmation)
  - Error handling

### 6. **PrivateRoute.jsx** - Protection
- Checks if user exists in `localStorage`
- Redirects to login if not authenticated

### 7. **App.jsx** - Router
```
/             → Login
/dashboard    → Dashboard (protected)
/manage/:entity → ManagePage (protected)
```

---

## Data Flow

```
User logs in (Login.jsx)
    ↓
Username stored in localStorage
    ↓
Navigate to Dashboard (PrivateRoute checks user)
    ↓
Dashboard shows entity links
    ↓
Click entity → ManagePage with entity param
    ↓
ManagePage loads entity config and API data
    ↓
User creates/updates/deletes items
    ↓
API calls via api.js
    ↓
UI updates
```

---

## How to Extend

### Add New Entity
1. Add to `config.js`:
```javascript
config = {
  ...
  projects: {
    endpoint: "/projects",
    fields: ["name", "manager", "budget"]
  }
}
```

2. Add link in `Dashboard.jsx` - it will auto-appear from config!

### Backend API
The app expects a REST API at `http://localhost:5000/api` with:
- `GET /:entity` - Get all items
- `GET /:entity/:id` - Get one item
- `POST /:entity` - Create
- `PUT /:entity/:id` - Update
- `DELETE /:entity/:id` - Delete
**⚠️ Saving won't work without the backend running!**
---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| API 404 errors | Check backend URL: `http://localhost:5000/api` |
| Login loop | Clear localStorage: `localStorage.clear()` |
| Can't edit item | Check if item has `_id` or `id` field |
| Form shows wrong fields | Check entity name in URL matches `config.js` |

---

## Testing Locally

### **Full Application (Frontend + Backend)**

**Step 1: Start Backend**
```bash
cd ../epms-backend
npm install
npm start  # Runs on http://localhost:5000
```

**Step 2: Start Frontend** (in new terminal)
```bash
cd frontend
npm install
npm run dev  # Runs on http://localhost:5173 (or next available port)
```

**Step 3: Login**
- Username: `admin`
- Password: `password`

### **Frontend Only**
```bash
npm run dev  # Won't save data without backend
npm run lint
```

Visit: `http://localhost:5173`

---

## Design Principles

✅ **Simple** - Easy to read and understand  
✅ **DRY** - Reusable config and components  
✅ **Consistent** - Same patterns throughout  
✅ **Validated** - Input checks and error handling  
✅ **Styled** - Tailwind CSS for clean UI  

---

## Quick Debug Tips

1. **Check browser console** for errors
2. **Check Network tab** for API calls
3. **Use `localStorage.getItem('user')`** to verify session
4. **Add `console.log()`** in components to trace data flow
5. **Check config.js** if forms show wrong fields6. **Login credentials**: username `admin`, password `password`
---

Good luck studying! The code is clean and straightforward. 🚀
