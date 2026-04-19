# Nexus Hostels Start Script
# This script starts both backend and frontend servers simultaneously

Write-Host "Starting Nexus Hostels Full-Stack Application..." -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Yellow

# Start Backend Server
Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Start-Process -FilePath "cmd" -ArgumentList "/k cd /d c:\Users\Administrator\harinihostel\backend && npm run dev" -WindowStyle Normal

Write-Host "Waiting 3 seconds for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Start Frontend Server
Write-Host "Starting Frontend Server..." -ForegroundColor Cyan
Start-Process -FilePath "cmd" -ArgumentList "/k cd /d c:\Users\Administrator\harinihostel\nexus && npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "================================================" -ForegroundColor Yellow
Write-Host "Both servers are starting up!" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API will be available at: http://localhost:5000" -ForegroundColor White
Write-Host "Frontend App will be available at: http://localhost:5173 (or next available port)" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
Read-Host