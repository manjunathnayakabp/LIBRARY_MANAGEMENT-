# 🚀 MongoDB Atlas Quick Setup (2 Minutes)

## Copy-Paste Instructions

### 1. Create MongoDB Atlas Account (FREE)
```
Visit: https://www.mongodb.com/cloud/atlas
Click: "Sign Up Free"
Signup with your email
Verify email
```

### 2. Create Project
```
After login, click "Create" 
Name: LibriFlow
Click "Create Project"
```

### 3. Create Cluster
```
Click "Create a Deployment"
Choose: "Free" tier
Region: US East (or your nearest)
Cluster Name: libriflow
Click "Create"
Wait ~3 minutes for cluster to be ready
```

### 4. Create Database User
```
Left sidebar → "Database Access"
Click "+ ADD NEW DATABASE USER"
Username: libriflow_user
Password: LibriFlow@2026
Method: Scram (SHA-256) [selected by default]
Click "Add User"
```

### 5. Get Connection String
```
Left sidebar → "Database"
Click "Connect" on your cluster
Choose "Drivers"
Select: Node.js v5.3+
Copy the connection string
```

### 6. Update .env File
Replace `MONGODB_URI` in `backend/.env`:

```
MONGODB_URI=mongodb+srv://libriflow_user:LibriFlow@2026@cluster0.xxxxx.mongodb.net/libriflow?retryWrites=true&w=majority
```

Replace `xxxxx` with your actual cluster name (from the connection string)

### 7. Run Seed
```bash
cd backend
npm run seed
```

---

## You're Done! ✨

Login with:
- **Admin**: admin1 / admin123
- **Student**: student1 / password123

---

## If Step 5 is confusing, follow this:

1. In MongoDB Atlas, click "Connect"
2. Choose "Connect to your application"
3. Select "Drivers"
4. Copy the entire connection string (it starts with `mongodb+srv://`)
5. Replace `<password>` with: `LibriFlow@2026`
6. Replace `<dbname>` with: `libriflow`
7. Paste entire string into `MONGODB_URI` in `backend/.env`

---

That's it! Your database will have 100 books, 30 students, and 5 admins ready to go!
