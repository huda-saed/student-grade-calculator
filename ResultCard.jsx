import { SUBJECTS, MAX_MARK, calculateResult } from "../utils/grades.js";

// A big result card for the student that was just added
export default function ResultCard({ student, onClose }) {
  const { total, average, grade, passed } = calculateResult(student.marks);

  return (
    <section className={`card result-card ${passed ? "passed" : "failed"}`} aria-label="Latest result">
      <div className="result-top">
        <div>
          <p className="result-small">Latest result</p>
          <h2>{student.name}</h2>
        </div>
        <button className="btn ghost small" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="result-numbers">
        <div className="result-box">
          <span className="result-small">Total</span>
          <strong>
            {total} / {SUBJECTS.length * MAX_MARK}
          </strong>
        </div>
        <div className="result-box">
          <span className="result-small">Average</span>
          <strong>{average.toFixed(1)}</strong>
        </div>
        <div className="result-box">
          <span className="result-small">Grade</span>
          <strong>{grade}</strong>
        </div>
        <div className="result-box">
          <span className="result-small">Result</span>
          <strong>{passed ? "Pass" : "Fail"}</strong>
        </div>
      </div>
    </section>
  );
}
