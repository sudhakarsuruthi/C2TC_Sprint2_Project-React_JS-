import React, { useEffect, useState } from "react";

export default function StudentForm({ onCreate, onUpdate, editing, onCancel }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    if (editing) {
      setName(editing.name || "");
      setAge(String(editing.age || ""));
      setDepartment(editing.department || "");
    } else {
      setName("");
      setAge("");
      setDepartment("");
    }
  }, [editing]);

  function reset() {
    setName("");
    setAge("");
    setDepartment("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return alert("Name required");
    const payload = { name: name.trim(), age: Number(age) || 0, department: department.trim() || "N/A" };
    if (editing) {
      onUpdate(editing.id, payload);
    } else {
      onCreate(payload);
      reset();
    }
  }

  return (
    <div className="card form-card">
      <h2>{editing ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Name
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
        </label>

        <div className="row">
          <label>
            Age
            <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="20" />
          </label>

          <label>
            Department
            <input value={department} onChange={e => setDepartment(e.target.value)} placeholder="Computer Science" />
          </label>
        </div>

        <div className="actions">
          <button type="submit" className="btn primary">{editing ? "Save" : "Create"}</button>
          {editing ? (
            <button type="button" className="btn" onClick={onCancel}>Cancel</button>
          ) : (
            <button type="button" className="btn" onClick={reset}>Reset</button>
          )}
        </div>
      </form>
    </div>
  );
}
