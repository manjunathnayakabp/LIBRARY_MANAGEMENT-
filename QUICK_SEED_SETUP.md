# Quick Start: Seed Your Database

## TL;DR - Quick Setup

### For MongoDB Atlas (Cloud - Easiest):

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create free cluster
4. Add user: username `libriflow_user`, password `LibriFlow@2026`
5. Get connection string and update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://libriflow_user:LibriFlow@2026@cluster0.xxxxx.mongodb.net/libriflow?retryWrites=true&w=majority
   ```
6. Run:
   ```bash
   cd backend
   npm run seed
   ```

---

## What You Get

✅ **100 Books** across 8 categories (Fiction, Science, Tech, Business, Self-Help, History, Art, Philosophy)
✅ **30 Students** (student1-student30, password: password123)
✅ **5 Admins** (admin1-admin5, password: admin123)
✅ **10 Sample Transactions** automatically created

---

## Login & Test

After seeding completes:

```
Admin:  admin1 / admin123
Student: student1 / password123
```

Visit http://localhost:3000 and login!

---

## Seed Output

You'll see:
```
✅ Connected to MongoDB
✅ Created 5 Admin accounts
✅ Created 30 Student accounts
✅ Created 100 Books with 8 different categories
✅ Created 10 Sample Transactions

🎉 Database seeded successfully!
```

---

## Books Included

- **Fiction** (15): The Great Gatsby, 1984, Pride and Prejudice, etc.
- **Science** (15): Cosmos, Sapiens, A Brief History of Time, etc.
- **Technology** (15): Clean Code, Design Patterns, etc.
- **Business** (15): Good to Great, The Lean Startup, etc.
- **Self-Help** (15): Atomic Habits, Daring Greatly, etc.
- **History** (15): Guns Germs & Steel, The Silk Roads, etc.
- **Art & Design** (15): The Design of Everyday Things, etc.
- **Philosophy** (15): The Republic, Meditations, etc.

---

**That's it! Your library is ready to go.** 📚
