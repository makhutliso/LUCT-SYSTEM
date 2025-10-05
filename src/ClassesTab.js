import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

function ClassesTab({ token, role }) {
  const [classes, setClasses] = useState([]);
  const [newClass, setNewClass] = useState("");

  const fetchClasses = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/classes", {
        headers: { Authorization: token },
      });
      setClasses(res.data);
    } catch {
      alert("Failed to load classes");
    }
  }, [token]);

  useEffect(() => {
    fetchClasses();
  }, [fetchClasses]);

  const handleAddClass = async () => {
    if (!newClass) return;
    try {
      await axios.post(
        "http://localhost:5000/api/classes",
        { name: newClass },
        { headers: { Authorization: token } }
      );
      setNewClass("");
      fetchClasses();
    } catch {
      alert("Failed to add class");
    }
  };

  return (
  <div style={{ padding: "20px", backgroundColor: "#f5f6fa", borderRadius: "12px", minHeight: "300px" }}>
    <h4 style={{ marginBottom: "20px", color: "#2f3640" }}>Manage Classes</h4>

    {["lecturer", "prl", "pl"].includes(role) && (
      <div style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="text"
          placeholder="New Class Name"
          value={newClass}
          onChange={(e) => setNewClass(e.target.value)}
          style={{
            flex: "1",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #dcdde1",
            outline: "none",
          }}
        />
        <button
          onClick={handleAddClass}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#4cd137",
            color: "#fff",
            fontWeight: "500",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
        >
          Add Class
        </button>
      </div>
    )}

    <ul style={{ listStyle: "none", padding: 0 }}>
      {classes.map((c) => (
        <li
          key={c.id}
          style={{
            padding: "12px 15px",
            marginBottom: "10px",
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          {c.name}
        </li>
      ))}
    </ul>
  </div>
)}


export default ClassesTab;
