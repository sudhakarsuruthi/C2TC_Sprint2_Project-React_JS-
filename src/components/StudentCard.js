// StudentCard.js
import React from "react";

export default function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div
      className="card"
      style={{
        padding: "22px",
        borderRadius: "14px",
        background: "#ffffff",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.12)",
        marginBottom: "15px",
        border: "1px solid #ddd",
      }}
    >
      <h2 style={{ margin: "0 0 10px 0", fontWeight: "700", color: "#222" }}>
        {student.name}
      </h2>

      <p style={{ margin: "6px 0", fontSize: "16px", color: "#333" }}>
        <strong style={{ color: "#000" }}>Department:</strong> {student.department}
      </p>

      <p style={{ margin: "6px 0", fontSize: "16px", color: "#333" }}>
        <strong style={{ color: "#000" }}>Year:</strong> {student.year}
      </p>

      <div style={{ marginTop: "15px" }}>
        <button
          onClick={onEdit}
          style={{
            marginRight: "12px",
            padding: "8px 16px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          ✏️ Edit
        </button>

        <button
          onClick={onDelete}
          style={{
            padding: "8px 16px",
            background: "#dc3545",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}
