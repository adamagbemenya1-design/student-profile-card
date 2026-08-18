# 📚 Student Profile App

A React application demonstrating Components, Props, State, Lifecycle, and Hooks.

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Folder Structure

```
student-profile-app/
├── src/
│   ├── components/
│   │   ├── StudentCard.jsx    # Displays student info via props
│   │   └── Counter.jsx        # Counter with increment button
│   ├── App.jsx                # Main component with state & lifecycle
│   ├── App.css                # Styles with light/dark themes
│   ├── index.css              # Global styles
│   └── main.jsx               # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🧩 Components

| Component | File | Purpose |
|-----------|------|---------|
| `App` | `App.jsx` | Main component, manages all state |
| `StudentCard` | `StudentCard.jsx` | Displays student name, age, course |
| `Counter` | `Counter.jsx` | Shows count with view button |

## 📤 Props

Student data is passed from `App` → `StudentCard` via props:

```jsx
<StudentCard student={student} />
```

Each student object contains:
- `id` - Unique identifier
- `name` - Student name
- `age` - Student age
- `course` - Course of study

## 💾 State (useState)

| State Variable | Type | Purpose |
|----------------|------|---------|
| `count` | `number` | Tracks students viewed |
| `theme` | `string` | 'light' or 'dark' mode |
| `showWelcome` | `boolean` | Controls welcome banner visibility |

## 🔄 Lifecycle (useEffect)

### 1. Application Load
```jsx
useEffect(() => {
  console.log("Application Started");
  // Shows welcome after 3 seconds
}, []);
```

### 2. Counter Updates
```jsx
useEffect(() => {
  if (count > 0) {
    console.log("Counter Updated");
  }
}, [count]);
```

## 🌙 Theme Toggle

Click the theme button to switch between:
- ☀️ **Light Mode** - Purple gradient background
- 🌙 **Dark Mode** - Deep blue gradient background

## 🎁 Bonus Features

- ✅ Welcome banner appears after 3 seconds
- ✅ Smooth animations and transitions
- ✅ Responsive design for mobile/desktop
- ✅ Student avatars with initials

## 🎨 Design Decisions

1. **Lifting State Up** - Counter state lives in `App.jsx` so it's the single source of truth
2. **Gradient Themes** - Using CSS gradients for modern, visually appealing design
3. **Card Animations** - Fade-in effects when students are revealed
4. **Responsive Grid** - CSS Grid with auto-fit for flexible layouts

## 🛠️ Technologies Used

- ⚛️ React 18
- 🎨 CSS3 with Custom Properties
- ⚡ Vite for bundling

---

*Built with ❤️ for React Assignment*
