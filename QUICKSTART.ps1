#!/bin/bash
# LibriFlow Quick Start Script for Windows (PowerShell)

Write-Host "🚀 LibriFlow Quick Start" -ForegroundColor Cyan
Write-Host "========================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is running
Write-Host "✓ Checking MongoDB..."
try {
    $mongoCheck = mongod --version
    Write-Host "  MongoDB found!" -ForegroundColor Green
} catch {
    Write-Host "  ⚠️  MongoDB not found. Please install MongoDB from https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
    Write-Host "  Or ensure MongoDB service is running" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Installing Backend Dependencies..." -ForegroundColor Cyan
cd backend
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "  Backend dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "  ❌ Backend installation failed" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🌱 Seeding Database..." -ForegroundColor Cyan
npm run seed
if ($LASTEXITCODE -eq 0) {
    Write-Host "  Database seeded successfully!" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  Seeding failed. Check MongoDB connection" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Installing Frontend Dependencies..." -ForegroundColor Cyan
cd ..
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "  Frontend dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "  ❌ Frontend installation failed" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Cyan
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor Yellow
Write-Host "  cd backend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor Yellow
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Then open your browser to http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Test Credentials:" -ForegroundColor Magenta
Write-Host "  Student:   john_student / password" -ForegroundColor White
Write-Host "  Librarian: alex_librarian / password" -ForegroundColor White
Write-Host ""
