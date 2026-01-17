import { useEffect, useRef } from 'react';
import './Navigation.css';

function Navigation({ onFilterSelect, showDropdown, setShowDropdown }) {
  console.log('Navigation props:', { onFilterSelect, showDropdown, setShowDropdown });
  const wrapperRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') setShowDropdown(false);
    };
    
    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [showDropdown, setShowDropdown]);
  
  const handleSelect = (filterType) => {
    onFilterSelect(filterType);
    setShowDropdown(false)
  };
  
  // You can use your nav.svg or use an emoji
  const menuIcon = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0xMiA4YzEuMSAwIDItLjkgMi0ycy0uOS0yLTItMi0yIC45LTIgMiAuOSAyIDIgMnptMCAyYy0xLjEgMC0yIC45LTIgMnMuOSAyIDIgMiAyLS45IDItMi0uOS0yLTItMnptMCA2Yy0xLjEgMC0yIC45LTIgMnMuOSAyIDIgMiAyLS45IDItMi0uOS0yLTItMnoiLz48L3N2Zz4=';
  
  return (
    <div className="nav-container" ref={wrapperRef}>
      <button 
        className={`nav-button ${showDropdown ? 'active' : ''}`}
        onClick={() => setShowDropdown(!showDropdown)}
        aria-label="Filter menu"
      >
        <img src={menuIcon} alt="Menu" className="nav-icon" />
      </button>
      
      {showDropdown && (
        <div className="dropdown-menu">
          <div className="dropdown-header">
            <span>Filter Tasks</span>
            <button className="close-btn" onClick={() => setShowDropdown(false)}>×</button>
          </div>
          <div className="dropdown-item" onClick={() => handleSelect('All')}>
            <span className="filter-icon all">☰</span>
            <span>All Tasks</span>
            <span className="item-count">All</span>
          </div>
          <div className="dropdown-item" onClick={() => handleSelect('Completed')}>
            <span className="filter-icon completed">✓</span>
            <span>Completed</span>
            <span className="item-count">Done</span>
          </div>
          <div className="dropdown-item" onClick={() => handleSelect('Pending')}>
            <span className="filter-icon pending">●</span>
            <span>Pending</span>
            <span className="item-count">To-Do</span>
          </div>
          <div className="dropdown-item" onClick={() => handleSelect('Cancelled')}>
            <span className="filter-icon cancelled">✗</span>
            <span>Cancelled</span>
            <span className="item-count">Cancelled</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navigation;