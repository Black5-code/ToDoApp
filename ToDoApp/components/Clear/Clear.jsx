import './Clear.css';

function Clear({ onClearAll, disabled }) {
  return (
    <div className="clear-container">
      <button 
        onClick={onClearAll}
        disabled={disabled}
        className="clear-button"
        title="Clear all tasks"
      >
        <span className="clear-icon">🗑️</span>
        <span className="clear-text">Clear All</span>
        <span className="clear-warning">⚠️</span>
      </button>
      <div className="clear-hint">
        This will remove all tasks permanently
      </div>
    </div>
  );
}

export default Clear;