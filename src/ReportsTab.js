import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function ReportsTab({ token, role }) {
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [feedback, setFeedback] = useState({});
  const [ratings, setRatings] = useState({});

  const fetchReports = useCallback(
    async (query = "") => {
      try {
        const url = query
          ? `/api/reports/search?query=${encodeURIComponent(query)}`
          : "/api/reports/view";
        const res = await axios.get(`http://localhost:5000${url}`, {
          headers: { Authorization: token },
        });
        setReports(res.data || []);
      } catch (err) {
        console.error("Fetch reports error:", err);
        alert("Failed to load reports");
      }
    },
    [token]
  );

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleFeedback = async (id) => {
    if (role !== "prl") return;
    try {
      await axios.put(
        `http://localhost:5000/api/reports/feedback/${id}`,
        { feedback: feedback[id] || "" },
        { headers: { Authorization: token } }
      );
      alert("Feedback added");
      fetchReports();
    } catch (err) {
      console.error("Add feedback error:", err);
      alert("Failed to add feedback");
    }
  };

  const handleRate = async (id) => {
    const value = parseInt(ratings[id], 10);
    if (!value || value < 1 || value > 5) {
      alert("Please enter a number between 1 and 5");
      return;
    }
    try {
      await axios.post(
        "http://localhost:5000/api/rate",
        { report_id: id, rating: value },
        { headers: { Authorization: token } }
      );
      alert("Rating saved");
      fetchReports();
    } catch (err) {
      console.error("Rating error:", err);
      alert("Failed to save rating");
    }
  };

  const downloadExcel = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/reports/download/${id}`,
        {
          headers: { Authorization: token },
          responseType: "blob",
        }
      );
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `report_${id}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Download error:", err);
      alert("Download failed");
    }
  };

  const attendanceData = {
    labels: reports.map((r) => r.course_name || "Unknown"),
    datasets: [
      {
        label: "Actual Students",
        data: reports.map((r) => r.actual_students || 0),
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
      {
        label: "Registered Students",
        data: reports.map((r) => r.total_registered_students || 0),
        backgroundColor: "rgba(255, 206, 86, 0.7)",
        borderColor: "rgba(255, 206, 86, 1)",
        borderWidth: 1,
      },
    ],
  };

  const ratingData = {
    labels: reports.map((r) => r.course_name || "Unknown"),
    datasets: [
      {
        label: "Ratings",
        data: reports.map((r) => r.rating || 0),
        backgroundColor: reports.map(() =>
          `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(
            Math.random() * 255
          )}, ${Math.floor(Math.random() * 255)}, 0.7)`
        ),
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: false, font: { size: 18 } },
    },
  };

  return (
    <div className="p-4">
      <div className="mb-4 d-flex align-items-center gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Search by course or week..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="form-control w-25"
        />
        <button
          onClick={() => fetchReports(searchQuery)}
          className="btn btn-info text-white"
        >
          Search
        </button>
        <button
          onClick={() => {
            setSearchQuery("");
            fetchReports();
          }}
          className="btn btn-secondary"
        >
          Clear
        </button>
      </div>

      {/* ✅ Charts hidden for students */}
      {role !== "student" && reports.length > 0 && (
        <div className="mb-5">
          <div className="mb-4" style={{ height: "350px" }}>
            <Bar
              data={attendanceData}
              options={{
                ...chartOptions,
                plugins: {
                  ...chartOptions.plugins,
                  title: {
                    display: true,
                    text: "Attendance Overview",
                    font: { size: 18 },
                  },
                },
              }}
            />
          </div>
          <div style={{ height: "350px" }}>
            <Bar
              data={ratingData}
              options={{
                ...chartOptions,
                plugins: {
                  ...chartOptions.plugins,
                  title: {
                    display: true,
                    text: "Rating Overview",
                    font: { size: 18 },
                  },
                },
              }}
            />
          </div>
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-hover table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Course</th>
              <th>Week</th>
              <th>Lecturer</th>
              <th>Feedback</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted">
                  No reports found
                </td>
              </tr>
            ) : (
              reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.course_name || "N/A"}</td>
                  <td>{report.week_of_reporting || "N/A"}</td>
                  <td>{report.lecturer_name || "N/A"}</td>
                  <td>{report.feedback || "None"}</td>
                  <td>{report.rating ? `${report.rating}/5` : "Not rated"}</td>
                  <td>
                    <div className="d-flex flex-column gap-2">
                      {role === "prl" && (
                        <>
                          <input
                            type="text"
                            placeholder="Add feedback..."
                            value={feedback[report.id] || ""}
                            onChange={(e) =>
                              setFeedback((prev) => ({
                                ...prev,
                                [report.id]: e.target.value,
                              }))
                            }
                            className="form-control form-control-sm"
                          />
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => handleFeedback(report.id)}
                          >
                            Add Feedback
                          </button>
                        </>
                      )}

                      <input
                        type="number"
                        min="1"
                        max="5"
                        placeholder="Rate 1-5"
                        value={ratings[report.id] || ""}
                        onChange={(e) =>
                          setRatings((prev) => ({
                            ...prev,
                            [report.id]: e.target.value,
                          }))
                        }
                        className="form-control form-control-sm"
                      />
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleRate(report.id)}
                      >
                        Rate
                      </button>

                      {/* ✅ Excel download hidden for students */}
                      {role !== "student" && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => downloadExcel(report.id)}
                        >
                          Download Excel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReportsTab;
