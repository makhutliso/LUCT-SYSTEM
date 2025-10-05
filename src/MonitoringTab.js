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

function MonitoringTab({ token }) {
  const [monitoringData, setMonitoringData] = useState([]);

  const fetchMonitoring = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/monitoring", {
        headers: { Authorization: token },
      });
      setMonitoringData(res.data);
    } catch {
      alert("Failed to load monitoring data");
    }
  }, [token]);

  useEffect(() => {
    fetchMonitoring();
  }, [fetchMonitoring]);

  // Chart data
  const chartData = {
    labels: monitoringData.map((item) => item.description || "Item"),
    datasets: [
      {
        label: "Value",
        data: monitoringData.map((item) => item.value || 0),
        backgroundColor: monitoringData.map(() => `rgba(${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, ${Math.floor(Math.random()*255)}, 0.7)`),
        borderColor: monitoringData.map(() => `rgba(0,0,0,0.7)`),
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Monitoring Overview", font: { size: 18 } },
    },
  };

  return (
    <div className="p-4">
      <h4>Monitoring</h4>
      {monitoringData.length === 0 ? (
        <p>No monitoring data available.</p>
      ) : (
        <>
          <div style={{ height: "350px", marginBottom: "20px" }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
          <ul className="list-group">
            {monitoringData.map((item, index) => (
              <li key={index} className="list-group-item">
                {item.description}: {item.value}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default MonitoringTab;
