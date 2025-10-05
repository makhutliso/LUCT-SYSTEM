import React, { useState } from "react";
import ReportsTab from "./ReportsTab";
import CoursesTab from "./CoursesTab";
import ClassesTab from "./ClassesTab";
import LecturesTab from "./LecturesTab";
import MonitoringTab from "./MonitoringTab";
import ReportForm from "./ReportForm";
import ManageUsers from "./ManageUsers";
// (future admin tabs can go here: SettingsTab, AuditLogsTab, etc.)

function Dashboard({ token, role, onLogout }) {
  const [activeTab, setActiveTab] = useState(
    role.toLowerCase() === "admin" ? "manageUsers" : "reports"
  );

  const roleTabs = {
    student: ["monitoring", "reports"],
    lecturer: ["classes", "reports", "monitoring", "reportForm"],
    prl: ["courses", "reports", "monitoring", "classes"],
    pl: ["courses", "reports", "monitoring", "classes", "lectures"],
    admin: [
      "manageUsers", // 👥 User management
      "courses",     // 📚 Course management
      "classes",     // 🏫 Class schedules
      "reports",     // 📊 Institution-wide reports
      "monitoring",  // 📈 Monitoring activities
    ],
  };

  // Wrapper to center everything
  const wrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f5f6fa",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  // Dashboard card
  const containerStyle = {
    width: "90%",
    maxWidth: "1000px",
    padding: "30px",
    background: "#fff",
    borderRadius: "15px",
    boxShadow: "0px 8px 30px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "600px",
  };

  const headerStyle = {
    marginBottom: "20px",
    fontWeight: "600",
    color: "#2f3640",
    textAlign: "center",
  };

  const roleStyle = {
    color: "#4cd137",
  };

  const tabsContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    justifyContent: "center",
    marginBottom: "25px",
  };

  const tabBtnStyle = (isActive) => ({
    padding: "12px 24px",
    border: "2px solid transparent",
    borderRadius: "10px",
    background: isActive
      ? "linear-gradient(135deg, #4cd137, #44bd32)"
      : "#f0f0f0",
    color: isActive ? "#fff" : "#2f3640",
    fontWeight: "600",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: isActive
      ? "0px 6px 18px rgba(76, 209, 55, 0.3)"
      : "0px 3px 6px rgba(0,0,0,0.05)",
    transform: isActive ? "scale(1.05)" : "scale(1)",
  });

  const contentStyle = {
    flexGrow: 1,
    backgroundColor: "#fafafa",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.05)",
    transition: "all 0.3s ease",
  };

  const logoutContainer = {
    marginTop: "20px",
    textAlign: "center",
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "reports":
        return <ReportsTab token={token} role={role} />;
      case "courses":
        return <CoursesTab token={token} role={role} />;
      case "classes":
        return <ClassesTab token={token} role={role} />;
      case "lectures":
        return <LecturesTab token={token} role={role} />;
      case "reportForm":
        return <ReportForm token={token} role={role} />;
      case "monitoring":
        return <MonitoringTab token={token} />;
      case "manageUsers":
        return <ManageUsers token={token} />;
      default:
        return null;
    }
  };

  return (
    <div style={wrapperStyle}>
      <div style={containerStyle}>
        <div>
          <div style={headerStyle}>
            <h2>
              :::: Dashboard ::::::{" "}
              <span style={roleStyle}>{role.toUpperCase()}</span>
            </h2>
          </div>

          {/* Tabs */}
          {roleTabs[role.toLowerCase()]?.length > 0 && (
            <div style={tabsContainerStyle}>
              {roleTabs[role.toLowerCase()].map((tab) => (
                <button
                  key={tab}
                  style={tabBtnStyle(activeTab === tab)}
                  onClick={() => setActiveTab(tab)}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "scale(1.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.transform =
                      activeTab === tab ? "scale(1.05)" : "scale(1)")
                  }
                >
                  {tab === "manageUsers"
                    ? "Manage Users"
                    : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          )}

          {/* Content */}
          <div style={contentStyle}>{renderTabContent()}</div>
        </div>

        {/* Logout */}
        {onLogout && (
          <div style={logoutContainer}>
            <button
              className="btn btn-danger px-4 fw-semibold"
              style={{ borderRadius: "20px" }}
              onClick={onLogout}
            >
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
