# LibriFlow - Modern Library Management System

A full-stack library management application built with React, TypeScript, Node.js, and MongoDB.

## 🎯 Features

✅ **User Authentication**
- Login/Register for Students and Librarians
- JWT-based authentication
- Secure password hashing with bcryptjs

✅ **Book Management**
- Search and browse library catalog
- View book details and availability
- Barcode-based book identification

✅ **Book Transactions**
- Issue books to members (14-day loan period)
- Return books and calculate fines for overdue items
- Track transaction history

✅ **Dashboard**
- Real-time library statistics
- Issued vs. available books
- Member management
- Overdue book tracking

✅ **Member Management**
- Search and filter students
- View member profiles
- Transaction history per member

## 📋 Project Structure

```
libriflow/
├── frontend/                 (React + TypeScript + Vite)
│   ├── src/
│   ├── pages/               (UI pages)
│   ├── components/          (React components)
│   ├── services/            (API integration)
│   └── types.ts             (TypeScript types)
│
└── backend/                 (Node.js + Express)
    ├── src/
    │   ├── models/          (MongoDB schemas)
    │   ├── controllers/      (Business logic)
    │   ├── routes/          (API endpoints)
    │   ├── middleware/       (Auth, etc.)
    │   └── server.js        (Express app)
    └── seed.js              (Database seeding)
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env if needed (default values work for local development)
   ```

3. **Verify MongoDB is running**
   ```bash
   # Windows: MongoDB should be running as a service
   # Mac: brew services start mongodb-community
   # Linux: sudo systemctl start mongod
   ```

4. **Seed sample data**
   ```bash
   npm run seed
   ```

5. **Start backend server**
   ```bash
   npm run dev
   ```
   Server runs at: `http://localhost:5000`

### Frontend Setup

1. **Install dependencies** (from project root)
   ```bash
   npm install
   ```

2. **Configure environment** (if needed)
   ```bash
   # .env file should already have:
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Start frontend development server**
   ```bash
   npm run dev
   ```
   App runs at: `http://localhost:3000`

## 🔐 Test Credentials

After running the seed script:

**Student Account:**
- Username: `john_student`
- Password: `password`

**Librarian Account:**
- Username: `alex_librarian`
- Password: `password`

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/login              - Login with username and role
POST   /api/auth/register           - Register new user
GET    /api/auth/profile            - Get logged-in user profile
```

### Book Endpoints
```
GET    /api/books                   - Get all books
GET    /api/books/search            - Search books by title/author/ISBN
GET    /api/books/:barcode          - Get book by barcode
POST   /api/books                   - Create new book (requires auth)
GET    /api/dashboard-stats         - Get library statistics
```

### Transaction Endpoints
```
POST   /api/transactions/issue      - Issue a book to member
POST   /api/transactions/return     - Return a book
GET    /api/transactions/transactions - Get all transactions
GET    /api/transactions/student/:id - Get student's history
GET    /api/transactions/overdues   - Get overdue books
```

### Member Endpoints
```
GET    /api/members                 - Get all members
GET    /api/members/search          - Search members
GET    /api/members/:id             - Get member details
```

## 🛠️ Technology Stack

**Frontend:**
- React 19
- TypeScript
- Vite
- TailwindCSS
- Recharts (data visualization)
- Lucide React (icons)
- React Hot Toast (notifications)

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs (password hashing)
- CORS support

## 📝 Key Features Explained

### Authentication Flow
1. User enters username/password and selects role (Student/Librarian)
2. Backend validates credentials and generates JWT token
3. Token stored in localStorage for subsequent API calls
4. All protected endpoints require valid JWT in Authorization header

### Book Issuing Process
1. Librarian scans book barcode or searches for book
2. System checks availability
3. Librarian selects member from database
4. System creates transaction with 14-day due date
5. Book availability count decremented

### Fine Calculation
- Fine: $1.00 per day after due date
- Calculated automatically on return
- Transaction status updates to RETURNED/OVERDUE

### Real-time Sync
- All data fetched from MongoDB in real-time
- Dashboard stats calculated dynamically
- No hardcoded values

## 🔄 Environment Variables

**Backend (.env)**
```
MONGODB_URI=mongodb://localhost:27017/libriflow
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
NODE_ENV=development
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:5000/api
```

## ⚙️ Configuration

### Loan Period
- Default: 14 days (configurable in transaction controller)

### Fine Rate
- Default: $1.00 per day overdue (configurable in transaction controller)

### JWT Expiration
- Default: 24 hours (configurable in auth middleware)

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB service is running
- Check MONGODB_URI in .env
- Verify port 27017 is accessible

### CORS Errors
- Ensure backend is running on port 5000
- Check frontend API URL matches backend address
- Backend has CORS enabled for localhost:3000 and localhost:5173

### Login Not Working
- Verify backend is running (`npm run dev` in backend folder)
- Check username and password match seeded data
- Review backend logs for errors

### Empty Dashboard/Book List
- Run `npm run seed` in backend folder to populate data
- Check MongoDB connection
- Verify frontend is using correct API URL

## 📈 Future Enhancements

- [ ] Book renewal functionality
- [ ] Email notifications for due dates
- [ ] Advanced analytics and reporting
- [ ] Book reservation system
- [ ] Fine payment integration
- [ ] Admin dashboard
- [ ] Bulk book import
- [ ] QR code generation for books

## 📄 License

This project is provided as-is for educational purposes.

## 🤝 Support

For issues or questions, please check:
1. Backend setup guide: `backend/SETUP.md`
2. Console logs for detailed error messages
3. MongoDB connection status
4. API endpoint availability

---

**Happy Library Managing! 📚**
