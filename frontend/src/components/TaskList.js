import React, { useState, useEffect } from 'react';
import { taskAPI, userAPI, commentAPI } from '../utils/api';
import './TaskList.css';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState({});
  const [statusFilter, setStatusFilter] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [userList, setUserList] = useState([]);
  const [expandedTask, setExpandedTask] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [statusFilter, assigneeFilter]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch users
      const usersRes = await userAPI.getAll();
      const usersMap = {};
      usersRes.data.forEach(user => {
        usersMap[user.id] = user;
      });
      setUsers(usersMap);
      setUserList(usersRes.data);

      // Fetch tasks with filters
      const filters = {};
      if (statusFilter) filters.status = statusFilter;
      if (assigneeFilter) filters.assignedTo = assigneeFilter;
      
      const tasksRes = await taskAPI.getAll(filters);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskAPI.update(taskId, { status: newStatus });
      fetchData();
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.delete(taskId);
        fetchData();
      } catch (err) {
        console.error('Error deleting task:', err);
      }
    }
  };

  const handleAddComment = async (taskId) => {
    if (!commentText.trim()) return;

    try {
      await commentAPI.add(taskId, {
        text: commentText,
        userId: '1' // In a real app, this would be the logged-in user
      });
      setCommentText('');
      fetchData();
    } catch (err) {
      console.error('Error adding comment:', err);
    }
  };

  const handleDeleteComment = async (taskId, commentId) => {
    try {
      await commentAPI.delete(taskId, commentId);
      fetchData();
    } catch (err) {
      console.error('Error deleting comment:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'to-do':
        return '#dc3545';
      case 'in-progress':
        return '#ffc107';
      case 'done':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <div className="task-list-container">
      <div className="filters">
        <h2>Filter Tasks</h2>
        <div className="filter-group">
          <label htmlFor="statusFilter">Status:</label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="to-do">To-Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="assigneeFilter">Assigned To:</label>
          <select
            id="assigneeFilter"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
          >
            <option value="">All Users</option>
            {userList.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="tasks">
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks found</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-header">
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <p className="task-description">{task.description}</p>
                </div>
                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task.id, e.target.value)}
                    className="status-select"
                    style={{ borderColor: getStatusColor(task.status) }}
                  >
                    <option value="to-do">To-Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="task-meta">
                <span className="meta-item">
                  <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
                </span>
                <span className="meta-item">
                  <strong>Assigned to:</strong> {users[task.assignedTo]?.name || 'Unknown'}
                </span>
              </div>

              <div className="task-expand">
                <button
                  onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                  className="expand-btn"
                >
                  {expandedTask === task.id ? 'Hide' : 'Show'} Comments
                </button>
              </div>

              {expandedTask === task.id && (
                <div className="comments-section">
                  <h4>Comments</h4>
                  <div className="comments-list">
                    {task.comments && task.comments.length > 0 ? (
                      task.comments.map(comment => (
                        <div key={comment.id} className="comment">
                          <div className="comment-header">
                            <strong>{comment.userName}</strong>
                            <span className="comment-time">
                              {new Date(comment.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p>{comment.text}</p>
                          <button
                            className="delete-comment-btn"
                            onClick={() => handleDeleteComment(task.id, comment.id)}
                          >
                            Delete
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="no-comments">No comments yet</p>
                    )}
                  </div>

                  <div className="add-comment">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add a comment..."
                    />
                    <button
                      onClick={() => handleAddComment(task.id)}
                      className="comment-btn"
                    >
                      Add Comment
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskList;
