import { useState } from 'react';
import './AddTask.css';

function AddTask({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = () => {
    if (taskText.trim()) {
      onAddTask(taskText);
      setTaskText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="add-task-container">
      <div className={`input-wrapper ${isFocused ? 'focused' : ''}`}>
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="What needs to be done?"
          className="task-input"
        />
        <div className="input-decoration">
          <div className="decoration-line"></div>
        </div>
      </div>
      <button 
        onClick={handleSubmit}
        disabled={!taskText.trim()}
        className="submit-button"
        title="Add Task"
      >
        <span className="button-text">Add</span>
        <span className="button-icon">+</span>
      </button>
    </div>
  );
}

export default AddTask;