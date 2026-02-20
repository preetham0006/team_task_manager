const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let users = [
  { id: '1', name: 'Member1', email: 'M1@example.com' },
  { id: '2', name: 'Member2', email: 'M2@example.com' },
  { id: '3', name: 'Member3', email: 'M3@example.com' }
];

let tasks = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create mockups for the landing page',
    dueDate: '2026-03-15',
    status: 'in-progress',
    assignedTo: '1',
    createdBy: '1',
    comments: [],
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'Setup database',
    description: 'Configure MongoDB connection',
    dueDate: '2026-03-10',
    status: 'to-do',
    assignedTo: '2',
    createdBy: '1',
    comments: [],
    createdAt: new Date()
  }
];

// ===== USER ROUTES =====
app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email required' });
  }
  const newUser = { id: uuidv4(), name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// ===== TASK ROUTES =====

// Get all tasks
app.get('/api/tasks', (req, res) => {
  const { status, assignedTo } = req.query;
  
  let filteredTasks = tasks;
  
  if (status) {
    filteredTasks = filteredTasks.filter(t => t.status === status);
  }
  
  if (assignedTo) {
    filteredTasks = filteredTasks.filter(t => t.assignedTo === assignedTo);
  }
  
  res.json(filteredTasks);
});

// Get single task
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// Create task
app.post('/api/tasks', (req, res) => {
  const { title, description, dueDate, assignedTo, createdBy } = req.body;
  
  if (!title || !dueDate) {
    return res.status(400).json({ error: 'Title and due date required' });
  }
  
  const newTask = {
    id: uuidv4(),
    title,
    description: description || '',
    dueDate,
    status: 'to-do',
    assignedTo: assignedTo || createdBy,
    createdBy,
    comments: [],
    createdAt: new Date()
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  
  const { title, description, dueDate, status, assignedTo } = req.body;
  
  if (title) task.title = title;
  if (description !== undefined) task.description = description;
  if (dueDate) task.dueDate = dueDate;
  if (status) task.status = status;
  if (assignedTo) task.assignedTo = assignedTo;
  
  res.json(task);
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  
  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});

// ===== COMMENT ROUTES =====

// Add comment to task
app.post('/api/tasks/:id/comments', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  
  const { text, userId } = req.body;
  if (!text || !userId) {
    return res.status(400).json({ error: 'Text and userId required' });
  }
  
  const user = users.find(u => u.id === userId);
  const comment = {
    id: uuidv4(),
    text,
    userId,
    userName: user ? user.name : 'Unknown',
    createdAt: new Date()
  };
  
  task.comments.push(comment);
  res.status(201).json(comment);
});

// Get task comments
app.get('/api/tasks/:id/comments', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  
  res.json(task.comments);
});

// Delete comment
app.delete('/api/tasks/:taskId/comments/:commentId', (req, res) => {
  const task = tasks.find(t => t.id === req.params.taskId);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  
  const commentIndex = task.comments.findIndex(c => c.id === req.params.commentId);
  if (commentIndex === -1) return res.status(404).json({ error: 'Comment not found' });
  
  const deletedComment = task.comments.splice(commentIndex, 1);
  res.json(deletedComment[0]);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
