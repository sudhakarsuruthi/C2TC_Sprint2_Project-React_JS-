import React, { useEffect, useState } from "react";
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./api";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      setLoading(true);
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadStudents(); }, []);

  async function handleCreate(student) {
    try {
      setLoading(true);
      const response = await addStudent(student);
      setStudents(prev => [response.data, ...prev]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(id, student) {
    try {
      setLoading(true);
      const response = await updateStudent(id, student);
      setStudents(prev => prev.map(s => (s.id === response.data.id ? response.data : s)));
      setEditing(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      setLoading(true);
      await deleteStudent(id);
      setStudents(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>Student Manager</h1>
        <p className="subtitle">Create • Read • Update • Delete</p>
      </header>

      <main className="container">
        <section className="left">
          <StudentForm
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            editing={editing}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section className="right">
          {error && <div className="error">{error}</div>}
          {loading && <div className="loading">Loading...</div>}
          <StudentList
            students={students}
            onEdit={s => setEditing(s)}
            onDelete={handleDelete}
            reload={loadStudents}
          />
        </section>
      </main>

      <footer className="footer">
        <small>Connected to backend at <code>http://localhost:3000</code></small>
      </footer>
    </div>
  );
}

