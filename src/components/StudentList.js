// StudentList.js
import React from "react";
import StudentCard from "./StudentCard";

export default function StudentList({ students, onEdit, onDelete }) {
  if (!students || students.length === 0) {
    return (
      <div
        className="card empty"
        style={{
          padding: "25px",
          background: "#ffeeba",
          borderRadius: "12px",
          marginTop: "20px",
          fontWeight: "700",
          color: "#000",
          border: "1px solid #f0ad4e",
          fontSize: "18px",
        }}
      >
        🚫 No students found — please add one!
      </div>
    );
  }

  return (
    <div
      className="grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {students.map((s) => (
        <StudentCard
          key={s.id}
          student={s}
          onEdit={() => onEdit(s)}
          onDelete={() => onDelete(s.id)}
        />
      ))}
    </div>
  );
}

