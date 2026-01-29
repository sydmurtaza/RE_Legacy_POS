# Frontend Troubleshooting Guide

## ✅ Frontend Status Check

The frontend is running and responding on **http://localhost:3000**

## 🔍 Quick Checks

### 1. Open the Application
Open your web browser and navigate to:
```
http://localhost:3000
```

### 2. If You See a Blank Page

**Check Browser Console:**
1. Open Developer Tools:
   - **Chrome/Edge**: Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
   - **Firefox**: Press `F12` or `Cmd+Option+K` (Mac) / `Ctrl+Shift+K` (Windows)
   - **Safari**: Press `Cmd+Option+I` (enable Developer menu first)

2. Check the **Console** tab for any red error messages

3. Check the **Network** tab to see if JavaScript files are loading

### 3. Common Issues and Solutions

#### Issue: Blank White Page
**Solution:**
- Clear browser cache: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Check browser console for errors
- Try a different browser

#### Issue: "Cannot GET /" or 404 Error
**Solution:**
- Make sure you're accessing `http://localhost:3000` (not port 8080)
- Check if frontend is running: `lsof -ti:3000`

#### Issue: JavaScript Errors in Console
**Solution:**
- Check the error message
- Common issues:
  - Missing dependencies: Run `cd frontend && npm install`
  - Port conflict: Kill process on port 3000 and restart
  - Build errors: Check `logs/frontend.log`

#### Issue: "Network Error" or CORS Error
**Solution:**
- Make sure backend is running on port 8080
- Check backend logs: `tail -f logs/backend.log`
- Verify backend is accessible: `curl http://localhost:8080/api/auth/login`

### 4. Restart Frontend

If the frontend isn't working:

```bash
# Stop frontend
./stop.sh

# Or manually kill the process
lsof -ti:3000 | xargs kill -9

# Start again
./start.sh
```

### 5. Check Logs

View frontend logs:
```bash
tail -f logs/frontend.log
```

Look for:
- Compilation errors
- Webpack errors
- Module not found errors

### 6. Reinstall Dependencies

If nothing works, try reinstalling:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

## 🎯 Expected Behavior

When you open http://localhost:3000, you should see:
1. A login page with:
   - POS System logo
   - Username and password fields
   - Login button
   - Demo credentials section

2. After logging in:
   - Dashboard with statistics
   - Navigation menu
   - Professional UI with cards and charts

## 📞 Still Having Issues?

1. **Check all services are running:**
   ```bash
   ./start.sh status
   ```

2. **Verify ports:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:8080

3. **Check browser compatibility:**
   - Chrome/Edge (recommended)
   - Firefox
   - Safari (latest version)

4. **Try incognito/private mode** to rule out browser extensions

## 🔧 Quick Diagnostic Commands

```bash
# Check if frontend is running
lsof -ti:3000

# Check if frontend responds
curl http://localhost:3000

# View frontend logs
tail -f logs/frontend.log

# Restart everything
./start.sh restart
```

