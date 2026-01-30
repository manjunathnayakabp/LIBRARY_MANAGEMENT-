#!/bin/bash
# LibriFlow Quick Start Script for macOS and Linux

echo "🚀 LibriFlow Quick Start"
echo "========================"
echo ""

# Check if MongoDB is running
echo "✓ Checking MongoDB..."
if command -v mongod &> /dev/null; then
    echo "  MongoDB found! ✓"
else
    echo "  ⚠️  MongoDB not found. Please install:"
    echo "     Mac: brew install mongodb-community"
    echo "     Linux: sudo apt-get install mongodb"
    echo "     Then start: mongod or brew services start mongodb-community"
fi

echo ""
echo "📦 Installing Backend Dependencies..."
cd backend
npm install
if [ $? -eq 0 ]; then
    echo "  Backend dependencies installed! ✓"
else
    echo "  ❌ Backend installation failed"
    exit 1
fi

echo ""
echo "🌱 Seeding Database..."
npm run seed
if [ $? -eq 0 ]; then
    echo "  Database seeded successfully! ✓"
else
    echo "  ⚠️  Seeding failed. Check MongoDB connection"
fi

echo ""
echo "📦 Installing Frontend Dependencies..."
cd ..
npm install
if [ $? -eq 0 ]; then
    echo "  Frontend dependencies installed! ✓"
else
    echo "  ❌ Frontend installation failed"
    exit 1
fi

echo ""
echo "✅ Setup Complete!"
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "  npm run dev"
echo ""
echo "Then open your browser to http://localhost:3000"
echo ""
echo "Test Credentials:"
echo "  Student:   john_student / password"
echo "  Librarian: alex_librarian / password"
echo ""
