
# Student Dashboard

A modern, responsive, and interactive Student Dashboard built with **React, TypeScript, and Vite** as part of the Advanced Web Technologies Lab.

The application provides an intuitive interface for managing student information, searching and sorting student records, tracking favorite students, and managing student data with persistent storage.

---

## Project Overview

The Student Dashboard is designed to demonstrate the practical implementation of modern React concepts, reusable components, state management, React Hooks, Context API, form validation, and browser local storage.

It features a clean user interface with light and dark themes, responsive layouts, and interactive student management functionality.

## Features

### 1. Dashboard Interface
- Clean, modern, and responsive user interface.
- Professional dashboard header and footer.
- Student statistics, including total students and average GPA.
- Light and dark theme support.

### 2. Student Management
- Display student profiles with their information.
- Add new students through an interactive form.
- Remove students from the dashboard.
- Display student ID, name, major, GPA, and enrolled courses.
- Default profile avatar for students.

### 3. Search and Sorting
- Search students by name or major.
- Live search filtering.
- Sort students alphabetically (A–Z).
- Sort students by GPA (highest to lowest).
- Restore the default student order.

### 4. Favorite Students
- Mark and unmark students as favorites.
- Display the total number of favorite students.
- Update the favorite count dynamically.

### 5. Form Validation
- Full name is required.
- Student ID must contain numbers only.
- Duplicate student IDs are not allowed.
- Major is required.
- GPA must be between 0.00 and 4.00.
- Display validation errors directly in the form.
- Show a success notification when a student is added.

### 6. Data Persistence
- Store student records in browser localStorage.
- Automatically restore saved student data after refreshing the page.
- Preserve student information between browser sessions.

### 7. React Functionality
- Reusable functional components.
- Props and PropTypes validation.
- React useState and useEffect Hooks.
- React Context API for global state management.
- Simulated API fetching with a loading spinner.
- Dynamic browser document title.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type safety and development |
| Vite | Development server and build tool |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| React Hooks | State and lifecycle management |
| Context API | Global state management |
| localStorage | Persistent student data |
| PropTypes | Component prop validation |
| Lucide React | Icons |
| JavaScript (ES6+) | Application logic |

---


## Advanced Web Technologies Lab Implementation

This project was developed by extending the same application across three lab tasks.

### Lab 1: Foundation UI
- Created reusable functional components.
- Implemented component composition using props.
- Used PropTypes for component validation.
- Designed the dashboard using custom CSS.
- Displayed multiple student profiles and course tags.

### Lab 2: State and Effects
- Implemented simulated API fetching.
- Added loading states and a loading spinner.
- Implemented live student search.
- Added favorite functionality.
- Implemented student sorting.
- Used useEffect to dynamically update the document title.

### Lab 3: Context API and Forms
- Implemented ThemeContext for light and dark themes.
- Implemented StudentContext for global student state management.
- Refactored components to use useContext.
- Created an Add Student form with validation.
- Implemented student removal.
- Added success notifications using useEffect.
- Implemented localStorage for persistent data storage.

---







# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
