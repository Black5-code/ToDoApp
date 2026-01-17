import { useState, useEffect } from 'react';
// import Navigation from './components/Navigation/Navigation';
import AddTask from './components/AddTask/AddTask.jsx';
import Clear from './components/Clear/Clear.jsx';
import TaskList from './components/TaskList/TaskList.jsx';
// import TaskItem from './components/TaskItem/TaskItem.jsx'; // TaskItem is used inside TaskList
import './styles/App.css';

function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('All');
  const [showDropdown, setShowDropdown] = useState(false);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (taskText) => {
    if (taskText.trim() === '') return;
    
    const newTask = {
      id: Date.now(),
      text: taskText,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    
    setTasks([newTask, ...tasks]);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all tasks?')) {
      setTasks([]);
    }
  };

  const handleFilterSelect = (filterType) => {
    setFilter(filterType);
    setShowDropdown(false);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    cancelled: tasks.filter(t => t.status === 'Cancelled').length
  };

  return (
    <div className={`todo-app ${showDropdown ? 'dropdown-open' : ''}`}>
      <div className="todo-header">
        <div className="header-left">
          {/* <Navigation 
            onFilterSelect={handleFilterSelect}
            showDropdown={showDropdown}
            setShowDropdown={setShowDropdown}
          /> */}
          <h1 className="app-title">To-Do List</h1>
        </div>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-number completed-stat">{stats.completed}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>
      </div>

      <div className="current-filter">
        Showing: <span className={`filter-badge ${filter.toLowerCase()}`}>{filter}</span>
      </div>

      {/* TaskList with ALL required props */}
      <TaskList 
        tasks={filteredTasks}
        onUpdateStatus={updateTaskStatus}
        onDeleteTask={deleteTask}
        filter={filter}
      />

      <div className="input-section">
        <AddTask onAddTask={handleAddTask} />
        <Clear onClearAll={handleClearAll} disabled={tasks.length === 0} />
      </div>
    </div>
  );
}

export default TodoApp;