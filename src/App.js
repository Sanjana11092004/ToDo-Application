import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import { TaskList } from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const addTask = (text, priority, deadline) => {
    const nowISO = new Date().toISOString();
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        completed: false,
        priority: priority || 'Normal',
        deadline: deadline || nowISO,
        created: nowISO
      }
    ]);
  };

  const toggleComplete = id => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = id => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Clear all tasks?")) {
      setTasks([]);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div className={`app-container${tasks.length > 0 ? ' has-tasks' : ''}${darkMode ? ' dark' : ''}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <TaskInput addTask={addTask} />

      {/* Filter buttons and Clear All */}
      <div className="filter-bar">
        <div className="filter-buttons">
          {["All", "Pending", "Completed"].map(opt => (
            <button
              key={opt}
              className={filter === opt ? "active" : ""}
              onClick={() => setFilter(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        {tasks.length > 0 && (
          <button className="clear-all-btn" onClick={clearAll}>Clear All</button>
        )}
      </div>

      <TaskList tasks={filteredTasks} toggleComplete={toggleComplete} removeTask={removeTask} />
    </div>
  );
}
export default App;
