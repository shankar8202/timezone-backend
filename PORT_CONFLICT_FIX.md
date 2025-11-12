# Port 5000 Already in Use - Fix Guide

## Problem
Error: `EADDRINUSE: address already in use :::5000`

This means another process is already using port 5000.

## Solutions

### Option 1: Kill the Process Using Port 5000 (Windows)

1. **Find the process:**
   ```bash
   netstat -ano | findstr :5000
   ```
   This will show the Process ID (PID) using port 5000.

2. **Kill the process:**
   ```bash
   taskkill /PID <PID> /F
   ```
   Replace `<PID>` with the actual process ID from step 1.

3. **Start your server again:**
   ```bash
   npm run dev
   ```

### Option 2: Use a Different Port

1. **Create/Update `.env` file:**
   ```env
   PORT=3001
   ```

2. **Or set it inline:**
   ```bash
   PORT=3001 npm run dev
   ```

### Option 3: Find and Stop All Node Processes (Nuclear Option)

```bash
# Find all Node processes
tasklist | findstr node

# Kill all Node processes (use with caution!)
taskkill /IM node.exe /F
```

## Prevention

The server code has been updated to:
- Show a helpful error message when port is in use
- Provide instructions on how to fix it
- Handle graceful shutdown on SIGTERM

## Quick Commands Reference

```bash
# Check what's using port 5000
netstat -ano | findstr :5000

# Kill specific process
taskkill /PID <PID> /F

# Use different port
PORT=3001 npm run dev

# Or in .env file
PORT=3001
```

## Common Causes

1. **Previous server instance still running** - Most common
2. **Another application using port 5000** - Check for other Node apps
3. **IDE/Editor running the server** - Check if you have multiple terminals open

## Verify Port is Free

After killing the process, verify:
```bash
netstat -ano | findstr :5000
```
Should return nothing if port is free.

