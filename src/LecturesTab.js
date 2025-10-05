import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

function LecturesTab({ token, role }) {
  const [lectures, setLectures] = useState([]);
  const [newLecture, setNewLecture] = useState("");

  const fetchLectures = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lectures", {
        headers: { Authorization: token },
      });
      setLectures(res.data);
    } catch {
      alert("Failed to load lectures");
    }
  }, [token]);

  useEffect(() => {
    fetchLectures();
  }, [fetchLectures]);

  const handleAddLecture = async () => {
    if (!newLecture) return;
    try {
      await axios.post(
        "http://localhost:5000/api/lectures",
        { title: newLecture },
        { headers: { Authorization: token } }
      );
      setNewLecture("");
      fetchLectures();
    } catch {
      alert("Failed to add lecture");
    }
  };

  if (role !== "pl") return null;

  return (
    <div>
      <h4>Manage Lectures</h4>
      <div className="mb-3">
        <input
          type="text"
          placeholder="Lecture Title"
          value={newLecture}
          onChange={(e) => setNewLecture(e.target.value)}
          className="form-control d-inline-block w-50 mr-2"
        />
        <button className="btn btn-primary" onClick={handleAddLecture}>
          Add Lecture
        </button>
      </div>
      <ul className="list-group">
        {lectures.map((l) => (
          <li key={l.id} className="list-group-item">
            {l.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LecturesTab;
