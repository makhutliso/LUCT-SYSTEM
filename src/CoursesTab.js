import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

function CoursesTab({ token, role }) {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState("");
  const [lecturerAssignments, setLecturerAssignments] = useState({});

  const fetchCourses = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses", {
        headers: { Authorization: token },
      });
      setCourses(res.data);
    } catch {
      alert("Failed to load courses");
    }
  }, [token]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleAddCourse = async () => {
    if (!newCourse) return;
    try {
      await axios.post(
        "http://localhost:5000/api/courses",
        { name: newCourse },
        { headers: { Authorization: token } }
      );
      setNewCourse("");
      fetchCourses();
    } catch {
      alert("Failed to add course");
    }
  };

  const handleAssignLecturer = async (courseId) => {
    const lecturerId = lecturerAssignments[courseId];
    if (!lecturerId) return;
    try {
      await axios.put(
        `http://localhost:5000/api/courses/${courseId}/assign`,
        { lecturerId },
        { headers: { Authorization: token } }
      );
      alert("Lecturer assigned");
      fetchCourses();
    } catch {
      alert("Failed to assign lecturer");
    }
  };

  return (
    <div>
      <h4>Manage Courses</h4>
      {role === "pl" && (
        <div className="mb-3">
          <input
            type="text"
            placeholder="New Course Name"
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
            className="form-control d-inline-block w-50 mr-2"
          />
          <button className="btn btn-primary" onClick={handleAddCourse}>
            Add Course
          </button>
        </div>
      )}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            {role === "pl" && <th>Assign Lecturer</th>}
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              {role === "pl" && (
                <td>
                  <div className="d-flex align-items-center">
                    <select
                      className="form-control d-inline-block w-50"
                      onChange={(e) =>
                        setLecturerAssignments({
                          ...lecturerAssignments,
                          [c.id]: e.target.value,
                        })
                      }
                      value={lecturerAssignments[c.id] || ""}
                    >
                      <option value="">Select Lecturer</option>
                      <option value="1">Lecturer 1</option>
                      <option value="2">Lecturer 2</option>
                    </select>
                    <button
                      className="btn btn-success btn-sm ml-2"
                      onClick={() => handleAssignLecturer(c.id)}
                    >
                      Assign
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CoursesTab;
