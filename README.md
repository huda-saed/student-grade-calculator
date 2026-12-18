# Student Grade Calculator

A simple, modern dashboard for calculating student grades, built with **React** and plain **CSS**. Student records are saved in the browser with **LocalStorage**, so they are still there when you come back.

## Features

- Enter a student's name and marks for 5 subjects
- Automatic **total**, **average**, **grade** (A, B, C, D, F), and **Pass / Fail**
- Add and delete student records
- Results table with colored grade badges
- Search students by name
- Summary cards: number of students, class average, pass rate, and top student
- A result card for the student you just added
- Records saved in LocalStorage
- Responsive blue and white design

## Grading Rules

| Average    | Grade | Result |
| ---------- | ----- | ------ |
| 80 or more | A     | Pass   |
| 70 - 79.9  | B     | Pass   |
| 60 - 69.9  | C     | Pass   |
| 50 - 59.9  | D     | Pass   |
| Below 50   | F     | Fail   |

Each mark must be between 0 and 100. You can change the grade limits in `src/utils/grades.js`.

## Getting Started

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
# 1. Install the dependencies
npm install

# 2. Start the app
npm run dev
```

Open the link shown in your terminal (usually http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
grade-calculator/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # Starts React
    ├── App.jsx                   # Main logic: students, search, add and delete
    ├── App.css                   # All the styling
    ├── components/
    │   ├── Header.jsx            # Page title
    │   ├── StatCards.jsx         # Summary cards
    │   ├── StudentForm.jsx       # Form for adding a student
    │   ├── ResultCard.jsx        # Result of the student just added
    │   ├── SearchBar.jsx         # Search box
    │   └── StudentTable.jsx      # Results table
    ├── hooks/
    │   └── useLocalStorage.js    # Saves and loads data from LocalStorage
    ├── utils/
    │   └── grades.js             # Subjects, grading rules, and calculations
    └── data/
        └── sampleStudents.js     # Three example students for the first visit
```

## How It Works (in short)

1. `App.jsx` keeps the list of students with the `useLocalStorage` hook. It works like `useState`, but also saves every change in the browser.
2. Only the name and marks are saved. Total, average, grade, and Pass / Fail are calculated every time by `calculateResult()` in `src/utils/grades.js`.
3. The search box filters the list while you type. It does not delete anything.
4. Deleting a student removes the record, and LocalStorage updates automatically.

## Customizing

- **Subjects:** edit the `SUBJECTS` list in `src/utils/grades.js`. The form and table update automatically. Records saved with the old subjects keep their old marks.
- **Pass mark and grade limits:** edit `PASS_MARK` and `getGrade()` in `src/utils/grades.js`.
- **Colors:** edit the variables at the top of `src/App.css`.
- **Start fresh:** delete the `students` entry in your browser's LocalStorage (Developer Tools > Application > Local Storage) and refresh.
