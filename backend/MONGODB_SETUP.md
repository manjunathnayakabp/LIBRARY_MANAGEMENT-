# MongoDB Setup Guide for LibriFlow

Since MongoDB is not installed locally, we recommend using **MongoDB Atlas** (free cloud database).

## Option 1: MongoDB Atlas (Recommended - Cloud)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up Free"
3. Create an account with your email
4. Verify your email

### Step 2: Create a Cluster
1. After signing in, click "Create" for a new project
2. Name your project (e.g., "LibriFlow")
3. Click "Create Project"
4. Click "Create a Deployment"
5. Choose "Free" tier
6. Select your preferred region (e.g., US East)
7. Click "Create Deployment"

### Step 3: Set Up Database Access
1. In the left sidebar, click "Database Access"
2. Click "Add New Database User"
3. Enter:
   - **Username**: `libriflow_user`
   - **Password**: Create a strong password (e.g., `LibriFlow@2026`)
   - Select "Scram (SHA-256)"
4. Click "Add User"

### Step 4: Get Connection String
1. In the left sidebar, click "Database"
2. Click "Connect" on your cluster
3. Select "Drivers" option
4. Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/libriflow?retryWrites=true&w=majority`)

### Step 5: Update .env File
Replace the `MONGODB_URI` in `backend/.env`:

```
MONGODB_URI=mongodb+srv://libriflow_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/libriflow?retryWrites=true&w=majority
```

Replace:
- `YOUR_PASSWORD` with your actual password
- `cluster0.xxxxx` with your actual cluster path

### Step 6: Run Seed Script
```bash
cd backend
npm run seed
```

---

## Option 2: Local MongoDB (If Installed)

### Check if MongoDB is Installed
```bash
mongod --version
```

If it shows a version, MongoDB is installed.

### Start MongoDB Service

**On Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or if installed via Chocolatey
mongod
```

**On Mac:**
```bash
brew services start mongodb-community
```

**On Linux:**
```bash
sudo systemctl start mongod
```

### Run Seed Script
```bash
cd backend
npm run seed
```

---

## Verify Seed Completed

After running the seed script, you should see:
```
✅ Created 5 Admin accounts
✅ Created 30 Student accounts
✅ Created 100 Books with 8 different categories
✅ Created 10 Sample Transactions
```

---

## Login Credentials After Seeding

### Admin (Librarian):
- **Username**: admin1
- **Password**: admin123

### Student:
- **Username**: student1
- **Password**: password123

You can also use:
- student2 - student30 (all with password: `password123`)
- admin1 - admin5 (all with password: `admin123`)

---

## Troubleshooting

### "ECONNREFUSED" Error
- MongoDB is not running or not configured
- Use Option 1 (MongoDB Atlas) for a simpler setup

### Connection Timeout
- Check internet connection (for Atlas)
- Check firewall settings
- Verify connection string in `.env` file

### "Database already exists" Error
- The seed script clears existing data first
- This is normal behavior

---

Need help? Check the MongoDB documentation:
- Atlas: https://docs.atlas.mongodb.com/
- Local MongoDB: https://docs.mongodb.com/manual/
