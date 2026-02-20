import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTaskCreated = () => {
    setRefreshKey(refreshKey + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Team Task Manager</h1>
        <p>Collaborate and manage tasks efficiently</p>
      </header>

      <main className="app-main">
        <TaskForm onTaskCreated={handleTaskCreated} />
        <TaskList key={refreshKey} />
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Team Task Manager. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
