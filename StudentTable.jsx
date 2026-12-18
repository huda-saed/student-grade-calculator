import { SUBJECTS, calculateResult } from "../utils/grades.js";

// Table of all student results
// students = the students to show (after searching), totalCount = all saved students
export default function StudentTable({ students, totalCount, onDelete }) {
  if (totalCount === 0) {
    return <p className="empty">No student records yet. Add your first student above.</p>;
  }

  if (students.length === 0) {
    return <p className="empty">No students match your search.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            {SUBJECTS.map((subject) => (
              <th key={subject}>{subject}</th>
            ))}
            <th>Total</th>
            <th>Average</th>
            <th>Grade</th>
            <th>Result</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, i) => {
            const { total, average, grade, passed } = calculateResult(student.marks);
            return (
              <tr key={student.id}>
                <td>{i + 1}</td>
                <td className="name-cell">{student.name}</td>
                {SUBJECTS.map((subject) => (
                  <td key={subject}>{student.marks[subject]}</td>
                ))}
                <td>
                  <strong>{total}</strong>
                </td>
                <td>{average.toFixed(1)}</td>
                <td>
                  <span className={`badge grade-${grade}`}>{grade}</span>
                </td>
                <td>
                  <span className={`pill ${passed ? "pass" : "fail"}`}>{passed ? "Pass" : "Fail"}</span>
                </td>
                <td>
                  <button className="btn danger small" onClick={() => onDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
