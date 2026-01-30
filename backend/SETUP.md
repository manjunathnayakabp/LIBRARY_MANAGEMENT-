# LibriFlow Backend Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running locally, or MongoDB Atlas account)
- npm or yarn

## Installation Steps

### 1. Install MongoDB (if not already installed)

#### Windows:
- Download from: https://www.mongodb.com/try/download/community
- Run the installer and follow the setup wizard
- MongoDB should be running as a service

#### Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu):
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongod
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your settings (if needed)
# Default values should work for local development:
# MONGODB_URI=mongodb://localhost:27017/libriflow
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# PORT=5000
```

### 4. Seed Sample Data
```bash
npm run seed
```

This will create:
- 3 sample users (2 students, 1 librarian)
- 5 sample books
- 1 sample transaction

**Test Credentials:**
- Student: `john_student` / `password`
- Librarian: `alex_librarian` / `password`

### 5. Start the Backend Server
```bash
npm run dev
```

The server will start at: `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `GET /api/auth/profile` - Get user profile (requires auth token)

### Books
- `GET /api/books` - Get all books
- `GET /api/books/search?query=...` - Search books
- `GET /api/books/:barcode` - Get book by barcode
- `POST /api/books` - Create new book (requires auth)

### Transactions
- `POST /api/transactions/issue` - Issue a book
- `POST /api/transactions/return` - Return a book
- `GET /api/transactions/transactions` - Get all transactions
- `GET /api/transactions/student/:studentId` - Get student's transaction history
- `GET /api/transactions/overdues` - Get overdue books

### Members
- `GET /api/members` - Get all members
- `GET /api/members/search?query=...` - Search members
- `GET /api/members/:memberId` - Get member details

### Dashboard
- `GET /api/dashboard-stats` - Get dashboard statistics

## Frontend Configuration

The frontend is configured to connect to `http://localhost:5000/api` by default.

If you need to change this, edit the `.env` file in the frontend root:
```
VITE_API_URL=http://localhost:5000/api
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` (Windows cmd) or check Services
- Check if port 27017 is not blocked by firewall
- Verify MongoDB URI in `.env` file

### Port Already in Use
- Change PORT in `.env` file
- Or kill the process using port 5000:
  - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
  - Mac/Linux: `lsof -i :5000` then `kill <PID>`

### CORS Errors
- Ensure backend is running on correct port
- Check CORS configuration in `src/server.js`

## Development Notes

- All passwords in the database are hashed using bcryptjs
- JWT tokens expire after 24 hours
- Fine calculation: $1 per day after due date
- Default loan period: 14 days
