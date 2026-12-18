import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";
import sampleStudents from "./data/sampleStudents.js";
import Header from "./components/Header.jsx";
import StatCards from "./components/StatCards.jsx";
import StudentForm from "./components/StudentForm.jsx";
import ResultCard from "./components/ResultCard.jsx";
import SearchBar from "./components/SearchBar.jsx";
import StudentTable from "./components/StudentTable.jsx";

export default function App() {
  // All records are saved in LocalStorage under the name "students"
  const [savedStudents, setStudents] = useLocalStorage("students", sampleStudents);
  const [search, setSearch] = useState("");
  const [latest, setLatest] = useState(null); // the student that was just added

  // Safety check in case the saved data is not a list
  const students = Array.isArray(savedStudents) ? savedStudents : [];

  // Only keep students whose name contains the search text
  const visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function handleAdd(name, marks) {
    const newStudent = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      marks,
    };
    setStudents([...students, newStudent]);
    setLatest(newStudent);
  }

  function handleDelete(id) {
    setStudents(students.filter((student) => student.id !== id));
    if (latest && latest.id === id) setLatest(null); // hide the result card too
  }

  return (
    <div className="page">
      <div className="dashboard">
        <Header />
        <StatCards students={students} />
        <StudentForm onAdd={handleAdd} />
        {latest && <ResultCard student={latest} onClose={() => setLatest(null)} />}

        <section className="card">
          <div className="table-header">
            <h2>Student results</h2>
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <StudentTable students={visibleStudents} totalCount={students.length} onDelete={handleDelete} />
        </section>
      </div>
    </div>
  );
}
