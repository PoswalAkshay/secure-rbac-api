# Quick Start Guide 🚀

## Prerequisites
- Node.js 14+ installed
- MongoDB running (local or Atlas)
- Terminal/Command prompt

## 30-Second Setup

### Step 1: Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```
✅ Wait for: `Server running on port 5000`

### Step 2: Frontend (Terminal 2)
```bash
cd frontend
npm install
npm start
```
✅ Auto-opens: `http://localhost:3000`

## Quick Test Flow

### 1. Register User
- Fill name, email, password
- Click Register
- Login with same credentials

### 2. Create Task
- Click "Create New Task"
- Enter title: "Test Task"
- Select priority: High
- Select category: Work
- Click "Create Task"

### 3. Test Features
- ✅ View stats at top
- ✅ Click Filter to see advanced filters
- ✅ Search for task title
- ✅ Change task status
- ✅ Edit or delete task

### 4. Admin Dashboard (Optional)
- Create another user
- Manually set role to admin in MongoDB:
  ```
  db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
  ```
- Login as admin to see admin dashboard

## API Testing

Visit `http://localhost:5000/api-docs` for interactive Swagger documentation.

## Common Commands

**Stop servers**: Press `Ctrl+C` in terminal

**Clear console**: Type `clear` (Mac/Linux) or `cls` (Windows)

**Check MongoDB connection**: See logs in backend terminal

## Troubleshooting

### Port Already in Use
```bash
# Find process on port 5000
lsof -i :5000
# Kill it
kill -9 <PID>
```

### MongoDB Connection Failed
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`

### Frontend Won't Load
- Make sure backend is running first
- Check for CORS errors in console

## File Locations

- **Backend**: `./backend/`
- **Frontend**: `./frontend/`
- **Docs**: `./README.md`, `./FEATURES.md`
- **API Docs**: http://localhost:5000/api-docs

## What to Explore

- 📊 Real-time statistics dashboard
- 🔍 Advanced filtering and search
- ⚙️ Admin dashboard (if admin user)
- 📋 Task creation with categories
- 📅 Due date tracking
- 🎨 Modern UI with animations
- ✅ Smooth state management

---

**That's it! You have a production-ready task management system. 🎉**
