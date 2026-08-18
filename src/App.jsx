import { useState, useEffect } from 'react';
import StudentCard from './components/StudentCard';
import Counter from './components/Counter';
import './App.css';

const students = [
  {
    id: 1,
    name: "Joshua",
    age: 22,
    course: "Software Engineering"
  },
  {
    id: 2,
    name: "Harrison",
    age: 23,
    course: "UI/UX Design"
  },
  {
    id: 3,
    name: "Sarah",
    age: 21,
    course: "Data Science"
  },
  {
    id: 4,
    name: "Michael",
    age: 24,
    course: "Cybersecurity"
  },
  {
    id: 5,
    name: "Emily",
    age: 22,
    course: "Mobile Development"
  }
];

function App() {
  // State: Counter for students viewed
  const [count, setCount] = useState(0);

  // State: Theme toggle (light/dark)
  const [theme, setTheme] = useState('light');

  // State: Welcome message visibility
  const [showWelcome, setShowWelcome] = useState(false);

  // Lifecycle: Display "Application Started" on mount
  useEffect(() => {
    console.log("Application Started");

    // Bonus: Show welcome message after 3 seconds
    const timer = setTimeout(() => {
      setShowWelcome(true);
      console.log("Welcome Student!");
    }, 3000);

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, []);

  // Lifecycle: Display "Counter Updated" whenever counter changes
  useEffect(() => {
    if (count > 0) {
      console.log("Counter Updated");
    }
  }, [count]);

  // Handle theme toggle
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Handle view student (increment counter)
  const handleViewStudent = () => {
    if (count < students.length) {
      setCount(prevCount => prevCount + 1);
    }
  };

  // Get students to display based on counter
  const visibleStudents = students.slice(0, count);

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <h1 className="title">🎓 Student Profile App</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </header>

      {/* Bonus: Welcome message after 3 seconds */}
      {showWelcome && (
        <div className="welcome-banner">
          <span className="welcome-emoji">👋</span>
          Welcome Student!
        </div>
      )}

      <main className="main-content">
        {/* Counter Section */}
        <Counter count={count} onIncrement={handleViewStudent} />

        {/* Student Cards Section */}
        <section className="students-section">
          <h2 className="section-title">Student Profiles</h2>
          {count === 0 ? (
            <p className="no-students">
              Click "View Student" to see student profiles
            </p>
          ) : (
            <div className="students-grid">
              {visibleStudents.map(student => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Built with React | Components • Props • State • Hooks</p>
      </footer>
    </div>
  );
}

export default App;
