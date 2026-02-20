# Team-Based To-Do & Task Management App

A collaborative task management application with team features, real-time task assignments, and comment functionality.

## Features

✅ **Create Tasks** - Add tasks with title and due date
✅ **Assign Tasks** - Assign tasks to team members
✅ **Task Status** - Change task status (To-Do, In Progress, Done)
✅ **Comments** - Add comments to tasks for team discussion
✅ **Filter Tasks** - Filter by status or assignee
✅ **Team Collaboration** - Multiple users can manage tasks together

## Project Structure

```
chiac/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── [Express API server]
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── TaskForm.js
        │   ├── TaskForm.css
        │   ├── TaskList.js
        │   └── TaskList.css
        ├── utils/
        │   └── api.js
        ├── App.js
        ├── App.css
        ├── index.js
        └── index.css
```

## Tech Stack

- **Frontend**: React 18 + Axios
- **Backend**: Node.js + Express
- **Data**: In-memory storage (easily replaceable with MongoDB/SQL)

## Installation & Setup

### Backend Setup

```bash
cd backend
npm install
npm start
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

App runs on `http://localhost:3000`

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user

### Tasks
- `GET /api/tasks` - Get all tasks (supports filters: status, assignedTo)
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Comments
- `GET /api/tasks/:id/comments` - Get task comments
- `POST /api/tasks/:id/comments` - Add comment to task
- `DELETE /api/tasks/:taskId/comments/:commentId` - Delete comment

## Usage

1. **Create a Task**: Fill in the task form with title, description, due date, and assignee
2. **Change Status**: Click the status dropdown on a task to change its status
3. **Filter Tasks**: Use the filter panel to view tasks by status or assignee
4. **Add Comments**: Click "Show Comments" on a task to add or view comments
5. **Delete Tasks**: Click "Delete" to remove a task (with confirmation)

## Sample Data

The app comes with sample users and tasks:
- John Doe
- Jane Smith
- Bob Johnson

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication & authorization
- Real-time updates with WebSockets
- Task priorities & labels
- Email notifications
- Task templates
- Recurring tasks
- Analytics & reports

## License

MIT
