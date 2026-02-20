# Quick Start Guide

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Start the Backend Server

```bash
npm start
```

You should see: `Backend server running on http://localhost:5000`

### Step 3: Install Frontend Dependencies (in a new terminal)

```bash
cd frontend
npm install
```

### Step 4: Start the Frontend Application

```bash
npm start
```

The app will automatically open at `http://localhost:3000`

## Features Overview

### 1. Create Tasks
- Enter task title (required)
- Add optional description
- Set due date (required)
- Assign to team member
- Click "Create Task"

### 2. Manage Task Status
- Click the status dropdown on any task
- Choose: **To-Do** → **In Progress** → **Done**

### 3. Filter Tasks
Use the filter panel at the top:
- **Filter by Status**: View only To-Do, In Progress, or Done tasks
- **Filter by Assignee**: View tasks assigned to specific team members

### 4. Add Comments
- Click "Show Comments" on a task
- Type your comment in the text area
- Click "Add Comment"
- Comments show user name and timestamp

### 5. Delete Tasks or Comments
- Click "Delete" button on a task to remove it
- Click "Delete" on individual comments to remove them

## Sample Data

The system comes pre-loaded with:

**Team Members:**
- John Doe (ID: 1)
- Jane Smith (ID: 2)
- Bob Johnson (ID: 3)

**Sample Tasks:**
- Design landing page (assigned to John Doe)
- Setup database (assigned to Jane Smith)

## API Testing

Test the API directly:

```bash
# Get all tasks
curl http://localhost:5000/api/tasks

# Get all users
curl http://localhost:5000/api/users

# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Task",
    "description": "Task description",
    "dueDate": "2026-03-20",
    "assignedTo": "1",
    "createdBy": "1"
  }'
```

## Troubleshooting

**Backend won't start:**
- Ensure port 5000 is not in use: `netstat -ano | findstr :5000`
- Try a different port by modifying `server.js`

**Frontend won't start:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

**Connection refused errors:**
- Ensure backend is running on http://localhost:5000
- Check that CORS is enabled (it is by default)

**Port already in use:**
- Backend: Modify `PORT = 5000` in `server.js`
- Frontend: Set `PORT=3001` before running `npm start`

## Development Notes

- Backend uses in-memory storage (data resets on server restart)
- For persistent data, integrate MongoDB or PostgreSQL
- Comments and tasks are stored per session
- Authentication is not implemented in this version

## Next Steps

1. **Add Database**: Replace in-memory storage with MongoDB or PostgreSQL
2. **Add Authentication**: Implement user login/signup
3. **Real-time Updates**: Add WebSocket support for live task updates
4. **Email Notifications**: Send notifications when tasks are assigned
5. **Task Priorities**: Add priority levels (Low, Medium, High)
6. **Recurring Tasks**: Implement task recurrence

Happy task managing! 🎯
