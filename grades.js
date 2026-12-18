// The subjects every student is graded on.
// To add or rename a subject, just edit this list.
export const SUBJECTS = ["Mathematics", "English", "Science", "History", "Computer"];

// The highest mark in one subject
export const MAX_MARK = 100;

// A student passes when the average is at least this number
export const PASS_MARK = 50;

// Turns an average into a letter grade
export function getGrade(average) {
  if (average >= 80) return "A";
  if (average >= 70) return "B";
  if (average >= 60) return "C";
  if (average >= 50) return "D";
  return "F";
}

// Works out total, average, grade, and pass/fail from a student's marks
export function calculateResult(marks) {
  const total = SUBJECTS.reduce((sum, subject) => sum + Number(marks[subject] || 0), 0);
  const average = total / SUBJECTS.length;

  return {
    total,
    average,
    grade: getGrade(average),
    passed: average >= PASS_MARK,
  };
}

// Numbers for the dashboard cards at the top of the page
export function getClassStats(students) {
  if (students.length === 0) {
    return { count: 0, classAverage: 0, passRate: 0, topStudent: null };
  }

  const results = students.map((student) => calculateResult(student.marks));

  const classAverage = results.reduce((sum, r) => sum + r.average, 0) / students.length;
  const passedCount = results.filter((r) => r.passed).length;

  // Find the student with the highest average
  let topIndex = 0;
  results.forEach((r, i) => {
    if (r.average > results[topIndex].average) topIndex = i;
  });

  return {
    count: students.length,
    classAverage,
    passRate: (passedCount / students.length) * 100,
    topStudent: students[topIndex].name,
  };
}
