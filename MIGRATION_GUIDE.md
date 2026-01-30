# Migration Guide: From Hardcoded Data to Real Database

This guide explains the changes made to transform LibriFlow from a mock data system to a real database-backed application.

## 🔄 Changes Made

### 1. **Backend Architecture Added**

**New Folder:** `backend/`

- **Models** (MongoDB Schemas)
  - `User.js` - User authentication and profiles
  - `Book.js` - Book catalog and inventory
  - `Transaction.js` - Issue/return tracking

- **Controllers** (Business Logic)
  - `authController.js` - Login, register, profile
  - `bookController.js` - Book CRUD operations
  - `transactionController.js` - Issue, return, transaction history
  - `memberController.js` - Member search and management

- **Routes** (API Endpoints)
  - `auth.js` - Authentication routes
  - `books.js` - Book management routes
  - `transactions.js` - Transaction management routes
  - `members.js` - Member management routes

- **Middleware**
  - `auth.js` - JWT token verification

### 2. **Frontend API Service Refactored**

**File:** `pages/services/api.ts`

**Before (Mock Data):**
```typescript
// Using in-memory mock arrays
let MOCK_BOOKS: Book[] = [...]
let MOCK_TRANSACTIONS: IssuedBook[] = [...]

class ApiService {
  async login() {
    // Returned hardcoded mock user
  }
}
```

**After (Real API Calls):**
```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  async login(username: string, role: UserRole) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ username, password, role })
    });
    return await response.json();
  }
}
```

### 3. **Data Persistence**

**Before:**
- All data lost on page refresh
- No real user management
- No transaction history

**After:**
- All data stored in MongoDB
- User accounts with password hashing
- Complete transaction audit trail
- Real-time inventory tracking

### 4. **Authentication Enhancement**

**Before:**
- Login created mock token
- No password validation
- No role-based access control

**After:**
- Password hashing with bcryptjs
- JWT token generation
- Token expiration (24 hours)
- Authorization header validation on every request
- Role-based endpoints

### 5. **Database Schema**

#### Users Collection
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  role: 'STUDENT' | 'TEACHER',
  member_id: String (unique),
  first_name: String,
  last_name: String,
  phone: String,
  address: String,
  is_active: Boolean,
  created_at: Date,
  updated_at: Date
}
```

#### Books Collection
```javascript
{
  _id: ObjectId,
  title: String,
  author: String,
  isbn: String (unique),
  barcode_id: String (unique),
  total_copies: Number,
  available_copies: Number,
  cover_url: String,
  description: String,
  publisher: String,
  published_year: Number,
  category: String,
  is_active: Boolean,
  created_at: Date,
  updated_at: Date
}
```

#### Transactions Collection
```javascript
{
  _id: ObjectId,
  book_id: ObjectId (ref),
  book_title: String,
  student_id: ObjectId (ref),
  student_name: String,
  librarian_id: ObjectId (ref),
  issue_date: Date,
  due_date: Date,
  return_date: Date (optional),
  status: 'ISSUED' | 'RETURNED' | 'OVERDUE',
  fine_amount: Number,
  fine_paid: Boolean,
  created_at: Date,
  updated_at: Date
}
```

## 🔄 API Endpoints Mapping

### Authentication

| Feature | Before | After |
|---------|--------|-------|
| Login | Simulated in frontend | `POST /api/auth/login` |
| Register | Not available | `POST /api/auth/register` |
| Profile | Read from localStorage | `GET /api/auth/profile` |

### Books

| Feature | Before | After |
|---------|--------|-------|
| Get Books | Mock array | `GET /api/books` |
| Search Books | Client-side filter | `GET /api/books/search?query=...` |
| Get by Barcode | Array find() | `GET /api/books/:barcode` |
| Create Book | Not available | `POST /api/books` |

### Transactions

| Feature | Before | After |
|---------|--------|-------|
| Issue Book | Modified mock array | `POST /api/transactions/issue` |
| Return Book | Modified mock array | `POST /api/transactions/return` |
| History | Local filtering | `GET /api/transactions/student/:id` |
| All Transactions | Mock array | `GET /api/transactions/transactions` |

### Members

| Feature | Before | After |
|---------|--------|-------|
| Search Members | Hardcoded list | `GET /api/members/search?query=...` |
| Get All Members | Not available | `GET /api/members` |
| Get Member | Not available | `GET /api/members/:id` |

## 🚀 Running the New System

### Step 1: Start MongoDB
```bash
# Windows: MongoDB Service should be running
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Step 2: Install & Start Backend
```bash
cd backend
npm install
npm run seed          # Populate sample data
npm run dev          # Start server at http://localhost:5000
```

### Step 3: Start Frontend
```bash
# In root directory
npm run dev          # Start app at http://localhost:3000
```

## 🔐 Test Data After Migration

### Sample Users (Created by seed.js)
- **Student**: john_student / password
- **Librarian**: alex_librarian / password

### Sample Books
- The Great Gatsby (3 available)
- To Kill a Mockingbird (1 available)
- 1984 (7 available)
- Atomic Habits (2 available)
- Clean Code (4 available)

### Sample Transactions
- 1 book issued to john_student

## ✅ Verification Checklist

After migration:

- [ ] Backend starts without errors
- [ ] MongoDB connection successful
- [ ] Seed script completes successfully
- [ ] Frontend connects to backend API
- [ ] Login works with test credentials
- [ ] Dashboard shows real data from database
- [ ] Issue/return book operations work
- [ ] Member search returns database results
- [ ] Transactions persist after page refresh
- [ ] Fine calculations work correctly

## 🔧 Key Improvements

1. **Data Persistence** - All data survives page refreshes
2. **Scalability** - Can handle thousands of users and books
3. **Security** - Password hashing, JWT authentication
4. **Auditability** - Complete transaction history
5. **Real-time Sync** - Multiple users see same data
6. **Role-based Access** - Different permissions for students/librarians
7. **Error Handling** - Proper HTTP status codes and error messages
8. **Future-ready** - Easy to add new features

## 📝 Notes for Developers

- **Always** include Bearer token in Authorization header for protected endpoints
- **Token format**: `Authorization: Bearer <jwt_token>`
- **Token stored** in `localStorage.token`
- **User data stored** in `localStorage.current_user`
- **CORS enabled** for localhost:3000 and localhost:5173

## 🆘 Common Issues & Solutions

### Issue: "MongoDB not running"
**Solution**: Start MongoDB service or check connection URI in `.env`

### Issue: "CORS Error"
**Solution**: Ensure backend is running on port 5000 and frontend on 3000

### Issue: "Invalid credentials"
**Solution**: Check username/password in database using seed script

### Issue: "Cannot find module"
**Solution**: Run `npm install` in backend folder

---

Migration complete! You now have a production-ready library management system. 🎉
