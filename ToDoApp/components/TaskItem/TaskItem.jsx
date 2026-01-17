import { useState } from 'react';
import './TaskItem.css';

function TaskItem({ task, onUpdateStatus, onDeleteTask }) {
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleStatusChange = (newStatus) => {
    onUpdateStatus(task.id, newStatus);
  };

  const handleDelete = () => {
    if (showDeleteConfirm) {
      onDeleteTask(task.id);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div 
      className={`task-item ${task.status.toLowerCase()} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="task-content">
        <div className="task-status-indicator">
          <div className={`status-dot ${task.status.toLowerCase()}`}></div>
        </div>
        <div className="task-main">
          <div className="task-text">{task.text}</div>
          <div className="task-meta">
            <span className="task-time">{formatDate(task.createdAt)}</span>
            <span className={`task-status-badge ${task.status.toLowerCase()}`}>
              {task.status}
            </span>
          </div>
        </div>
      </div>
      <div className="task-actions">
        <button
          className={`action-btn complete-btn ${task.status === 'Completed' ? 'active' : ''}`}
          onClick={() => handleStatusChange('Completed')}
          title="Mark as completed"
        >
          ✓
        </button>
        <button
          className={`action-btn pending-btn ${task.status === 'Pending' ? 'active' : ''}`}
          onClick={() => handleStatusChange('Pending')}
          title="Mark as pending"
        >
          ↻
        </button>
        <button
          className={`action-btn cancel-btn ${task.status === 'Cancelled' ? 'active' : ''}`}
          onClick={() => handleStatusChange('Cancelled')}
          title="Mark as cancelled"
        >
          ✗
        </button>
        <button
          className={`action-btn delete-btn ${showDeleteConfirm ? 'confirm' : ''}`}
          onClick={handleDelete}
          title={showDeleteConfirm ? "Click again to confirm" : "Delete task"}
        >
          {showDeleteConfirm ? '!' : '🗑️'}
        </button>
      </div>
    </div>
  );
}

export default TaskItem;