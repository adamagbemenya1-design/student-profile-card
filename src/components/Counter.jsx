import React from 'react';

const Counter = ({ count, onIncrement }) => {
  return (
    <div className="counter-section">
      <h2 className="counter-title">Student Viewer</h2>
      <div className="counter-display">
        <span className="counter-label">Students Viewed:</span>
        <span className="counter-value">{count}</span>
      </div>
      <button className="counter-button" onClick={onIncrement}>
        View Student
      </button>
    </div>
  );
};

export default Counter;
