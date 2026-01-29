# Debugging Blank Page Issue

## Quick Fixes

### 1. Clear Browser Cache
- **Chrome/Edge**: Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
- Select "Cached images and files"
- Click "Clear data"
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### 2. Check Browser Console
1. Open Developer Tools: `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
2. Go to **Console** tab
3. Look for red error messages
4. Copy any errors you see

### 3. Check Network Tab
1. Open Developer Tools
2. Go to **Network** tab
3. Refresh the page (`F5`)
4. Look for files with red status (failed to load)
5. Check if `bundle.js` is loading (should be 200 status)

### 4. Try Different Browser
- Try Chrome, Firefox, or Safari
- Sometimes browser extensions can cause issues

### 5. Check if JavaScript is Enabled
- Make sure JavaScript is enabled in your browser
- The page should show "You need to enable JavaScript to run this app" if JS is disabled

### 6. Check Local Storage
1. Open Developer Tools
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Click on **Local Storage** → `http://localhost:3000`
4. Clear all items
5. Refresh the page

### 7. Verify Frontend is Running
```bash
# Check if frontend is running
lsof -ti:3000

# Check if it responds
curl http://localhost:3000

# View logs
tail -f logs/frontend.log
```

### 8. Restart Frontend
```bash
# Stop everything
./stop.sh

# Start again
./start.sh
```

## Common Errors and Solutions

### Error: "Cannot find module"
**Solution**: 
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Error: "Port 3000 is already in use"
**Solution**:
```bash
lsof -ti:3000 | xargs kill -9
./start.sh
```

### Error: "Module not found: Can't resolve"
**Solution**: Check if all files exist and imports are correct

### Blank page with no errors
**Possible causes**:
1. React app not mounting - check if `root` element exists
2. CSS hiding content - check if styles are loading
3. JavaScript error preventing render - check console

## Diagnostic Commands

```bash
# Check frontend status
./check-frontend.sh

# View real-time logs
tail -f logs/frontend.log

# Test if frontend responds
curl -I http://localhost:3000

# Check for JavaScript errors in build
cd frontend
npm run build
```

## Still Not Working?

1. **Check the browser console** - This is the most important step!
2. **Share the error message** from the console
3. **Check the Network tab** to see which files are failing to load
4. **Try incognito/private mode** to rule out extensions

## Expected Behavior

When working correctly, you should see:
- Login page with POS System logo
- Username and password fields
- Login button
- Demo credentials section

If you see a blank page, there's likely a JavaScript error preventing React from rendering.

