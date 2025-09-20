#!/bin/bash

# Grocery Store Application Startup Script
echo "🚀 Starting Grocery Store Application..."
echo "======================================"

# Function to check if port is in use
check_port() {
    lsof -i :$1 > /dev/null 2>&1
}

# Function to kill processes on specific ports
cleanup_ports() {
    echo "🧹 Cleaning up existing processes..."
    
    # Kill processes on port 5000 (backend)
    if check_port 5000; then
        echo "   Stopping backend server on port 5000..."
        lsof -ti:5000 | xargs kill -9 2>/dev/null || true
    fi
    
    # Kill processes on port 5175 (frontend)
    if check_port 5175; then
        echo "   Stopping frontend server on port 5175..."
        lsof -ti:5175 | xargs kill -9 2>/dev/null || true
    fi
    
    # Kill any npm processes
    pkill -f "npm run server" 2>/dev/null || true
    pkill -f "npm run dev" 2>/dev/null || true
    
    sleep 2
    echo "   ✅ Cleanup completed"
}

# Cleanup existing processes
cleanup_ports

echo ""
echo "📊 Checking MongoDB connection..."
# Check if MongoDB is accessible
if ! mongosh --eval "db.runCommand('ping')" --quiet grocery > /dev/null 2>&1; then
    echo "⚠️  MongoDB connection check failed, but continuing..."
else
    echo "✅ MongoDB is accessible"
fi

echo ""
echo "🔧 Starting backend server..."
cd /home/devika/Pictures/OnlineGrocery/grocery-store-main/server && npm run server &
backend_pid=$!

# Wait for backend to start
echo "   Waiting for backend to initialize..."
sleep 3

# Check if backend started successfully
if ! check_port 5000; then
    echo "❌ Backend failed to start on port 5000"
    kill $backend_pid 2>/dev/null
    exit 1
fi
echo "   ✅ Backend server started on port 5000"

echo ""
echo "🎨 Starting frontend server..."
cd /home/devika/Pictures/OnlineGrocery/grocery-store-main/client && npm run dev &
frontend_pid=$!

# Wait for frontend to start
echo "   Waiting for frontend to initialize..."
sleep 5

# Check if frontend started successfully
if ! check_port 5175; then
    echo "❌ Frontend failed to start on port 5175"
    kill $backend_pid $frontend_pid 2>/dev/null
    exit 1
fi
echo "   ✅ Frontend server started on port 5175"

echo ""
echo "� Application started successfully!"
echo "================================================"
echo "📝 Application URLs:"
echo "🛍️  Customer Store:    http://localhost:5175"
echo "👨‍💼 Seller Dashboard:  http://localhost:5175/seller"
echo "🔧 Backend API:       http://localhost:5000"
echo ""
echo "🔑 Seller Login Credentials:"
echo "📧 Email:    admin@grocery.com"
echo "🗝️  Password: password"
echo ""
echo "🌐 Open http://localhost:5175 in your browser"
echo "================================================"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down servers..."
    kill $backend_pid $frontend_pid 2>/dev/null
    cleanup_ports
    echo "✅ Servers stopped"
    exit 0
}

# Handle Ctrl+C
trap cleanup SIGINT

# Wait for both processes
wait $backend_pid $frontend_pid
