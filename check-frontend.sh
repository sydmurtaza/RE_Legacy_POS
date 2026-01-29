#!/bin/bash

echo "🔍 Checking Frontend Status..."
echo ""

# Check if port 3000 is in use
if lsof -ti:3000 > /dev/null 2>&1; then
    echo "✅ Port 3000 is in use"
    echo "   Process: $(lsof -ti:3000 | head -1)"
else
    echo "❌ Port 3000 is not in use"
    echo "   Frontend is not running"
    exit 1
fi

echo ""

# Check if frontend responds
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Frontend is responding on http://localhost:3000"
    echo ""
    echo "📋 Frontend HTML preview:"
    curl -s http://localhost:3000 | head -15
    echo ""
    echo ""
    echo "🌐 Open your browser and go to: http://localhost:3000"
    echo ""
    echo "💡 If you see a blank page:"
    echo "   1. Open browser Developer Tools (F12 or Cmd+Option+I)"
    echo "   2. Check the Console tab for errors"
    echo "   3. Check the Network tab to see if files are loading"
    echo ""
else
    echo "❌ Frontend is not responding"
    echo "   Check logs: tail -f logs/frontend.log"
fi

