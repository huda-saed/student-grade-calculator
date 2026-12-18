import { useState } from "react";
import { SUBJECTS, MAX_MARK } from "../utils/grades.js";

// Starting values: every subject has an empty mark
const emptyMarks = Object.fromEntries(SUBJECTS.map((subject) => [subject, ""]));

// Form for adding a new student record
export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState(emptyMarks);
  const [error, setError] = useState("");

  function handleMarkChange(subject, value) {
    setMarks({ ...marks, [subject]: value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    if (name.trim() === "") {
      setError("Please enter the student's name.");
      return;
    }

    // Check every mark, and convert the text values to numbers
    const numericMarks = {};
    for (const subject of SUBJECTS) {
      const text = marks[subject];
      const number = Number(text);
      if (text === "" || Number.isNaN(number) || number < 0 || number > MAX_MARK) {
        setError(`Enter a mark between 0 and ${MAX_MARK} for ${subject}.`);
        return;
      }
      numericMarks[subject] = number;
    }

    onAdd(name.trim(), numericMarks);
    setName("");
    setMarks(emptyMarks);
    setError("");
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add a student</h2>

      <div className="field name-field">
        <label htmlFor="name">Student name</label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Amina Yusuf"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="marks-grid">
        {SUBJECTS.map((subject) => (
          <div className="field" key={subject}>
            <label htmlFor={`mark-${subject}`}>{subject}</label>
            <input
              id={`mark-${subject}`}
              type="number"
              min="0"
              max={MAX_MARK}
              placeholder={`0–${MAX_MARK}`}
              value={marks[subject]}
              onChange={(e) => handleMarkChange(subject, e.target.value)}
            />
          </div>
        ))}
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn primary">
        Calculate and Add
      </button>
    </form>
  );
}
