import React from 'react';

const StudentCard = ({ student }) => {
  const { name, age, course } = student;

  return (
    <div className="student-card">
      <div className="student-avatar">
        {name.charAt(0)}
      </div>
      <div className="student-info">
        <h3 className="student-name">{name}</h3>
        <p className="student-detail">
          <span className="label">Age:</span> {age}
        </p>
        <p className="student-detail">
          <span className="label">Course:</span> {course}
        </p>
      </div>
    </div>
  );
};

export default StudentCard;
