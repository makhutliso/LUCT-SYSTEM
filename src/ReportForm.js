import React, { useState } from "react";
import axios from "axios";

function ReportForm({ token, role }) {
  const [newReport, setNewReport] = useState({
    faculty_name: "",
    class_name: "",
    week_of_reporting: "",
    date_of_lecture: "",
    course_name: "",
    course_code: "",
    lecturer_name: "",
    actual_students: "",
    total_registered_students: "",
    venue: "",
    scheduled_time: "",
    topic_taught: "",
    learning_outcomes: "",
    recommendations: "",
  });

  const handleAddReport = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/reports/submit",
        newReport,
        { headers: { Authorization: token } }
      );
      alert("Report submitted!");
      setNewReport({ ...newReport, faculty_name: "", class_name: "", week_of_reporting: "", date_of_lecture: "", course_name: "", course_code: "", lecturer_name: "", actual_students: "", total_registered_students: "", venue: "", scheduled_time: "", topic_taught: "", learning_outcomes: "", recommendations: "" });
    } catch (err) {
      alert("Failed to submit report");
    }
  };

  if (role !== "lecturer") return null; // Only lecturers see this form

  const inputStyle = {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #dcdde1",
    width: "100%",
  };

  const textareaStyle = { ...inputStyle, minHeight: "60px" };
  const buttonStyle = { padding: "10px 20px", border: "none", borderRadius: "8px", backgroundColor: "#4cd137", color: "#fff", cursor: "pointer" };

  return (
    <div style={{ background: "#f5f6fa", padding: "20px", borderRadius: "12px" }}>
      <h5 style={{ marginBottom: "15px", color: "#2f3640" }}>Lecturer Reporting Form</h5>
      <form onSubmit={handleAddReport}>
        <input style={inputStyle} placeholder="Faculty Name" value={newReport.faculty_name} onChange={(e) => setNewReport({ ...newReport, faculty_name: e.target.value })} />
        <input style={inputStyle} placeholder="Class Name" value={newReport.class_name} onChange={(e) => setNewReport({ ...newReport, class_name: e.target.value })} />
        <input style={inputStyle} placeholder="Week of Reporting" value={newReport.week_of_reporting} onChange={(e) => setNewReport({ ...newReport, week_of_reporting: e.target.value })} />
        <input style={inputStyle} type="date" value={newReport.date_of_lecture} onChange={(e) => setNewReport({ ...newReport, date_of_lecture: e.target.value })} />
        <input style={inputStyle} placeholder="Course Name" value={newReport.course_name} onChange={(e) => setNewReport({ ...newReport, course_name: e.target.value })} />
        <input style={inputStyle} placeholder="Course Code" value={newReport.course_code} onChange={(e) => setNewReport({ ...newReport, course_code: e.target.value })} />
        <input style={inputStyle} placeholder="Lecturer Name" value={newReport.lecturer_name} onChange={(e) => setNewReport({ ...newReport, lecturer_name: e.target.value })} />
        <input style={inputStyle} type="number" placeholder="Actual Students Present" value={newReport.actual_students} onChange={(e) => setNewReport({ ...newReport, actual_students: e.target.value })} />
        <input style={inputStyle} type="number" placeholder="Total Registered Students" value={newReport.total_registered_students} onChange={(e) => setNewReport({ ...newReport, total_registered_students: e.target.value })} />
        <input style={inputStyle} placeholder="Venue" value={newReport.venue} onChange={(e) => setNewReport({ ...newReport, venue: e.target.value })} />
        <input style={inputStyle} placeholder="Scheduled Time" value={newReport.scheduled_time} onChange={(e) => setNewReport({ ...newReport, scheduled_time: e.target.value })} />
        <input style={inputStyle} placeholder="Topic Taught" value={newReport.topic_taught} onChange={(e) => setNewReport({ ...newReport, topic_taught: e.target.value })} />
        <textarea style={textareaStyle} placeholder="Learning Outcomes" value={newReport.learning_outcomes} onChange={(e) => setNewReport({ ...newReport, learning_outcomes: e.target.value })} />
        <textarea style={textareaStyle} placeholder="Recommendations" value={newReport.recommendations} onChange={(e) => setNewReport({ ...newReport, recommendations: e.target.value })} />
        <button type="submit" style={buttonStyle}>Submit Report</button>
      </form>
    </div>
  );
}

export default ReportForm;
