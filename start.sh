#!/bin/bash

echo "Starting installation of dependencies..."

# 1. Install Backend Dependencies
echo "Installing Backend..."
cd backend
npm install
# Optional: If you need to build the project sooner
# npm run build 
cd ..

# 2. nstall Frontend Dependencies
echo "Installing Frontend..."
cd frontend
npm install
cd ..

echo "Complete installation."

# 3. Start Backend in the background
echo "Setting up the backend (Port 3001)..."
cd backend

npm run start:dev & 
BACKEND_PID=$!
cd ..

while ! curl -s http://localhost:3001/api/docs > /dev/null; do
  sleep 2
  echo "   ... Backend Loading"
done

# 4. Start Frontend
echo "Building Frontend (Vite)..."
cd frontend
npm run dev

kill $BACKEND_PID