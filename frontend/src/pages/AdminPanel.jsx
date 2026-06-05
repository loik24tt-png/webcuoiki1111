import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import AdminDashboard from "./AdminDashboard.jsx";
import AdminTournamentRegistrations from "./AdminTournamentRegistrations.jsx";
import AdminMatchSchedule from "./AdminMatchSchedule.jsx";
import AdminUserManagement from "./AdminUserManagement.jsx";
import AdminRankings from "./AdminRankings.jsx";
import AdminNews from "./AdminNews.jsx";
import AdminTeams from "./AdminTeams.jsx";

export default function AdminPanel({ onLogout }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [username, setUsername] = useState("");
  const [highlightedTeamData, setHighlightedTeamData] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("football_username");
    setUsername(user || "Admin");
  }, []);

  const tabs = [
    { id: "dashboard", label: "📊 Dashboard", icon: "📊" },
    { id: "teams", label: "⚽ Đội Bóng", icon: "⚽" },
    { id: "news", label: "📰 Tin Tức", icon: "📰" },
    { id: "registrations", label: "📋 Đơn Đăng Ký", icon: "📋" },
    { id: "matches", label: "⚽ Lịch Thi Đấu", icon: "⚽" },
    { id: "rankings", label: "🏆 Bảng Xếp Hạng", icon: "🏆" },
    { id: "users", label: "👥 Tài Khoản", icon: "👥" }
  ];

  const TabButton = ({ tab, isActive }) => (
    <button
      onClick={() => setActiveTab(tab.id)}
      style={{
        padding: "0.8rem 1.5rem",
        background: isActive ? "#667eea" : "#f0f0f0",
        color: isActive ? "white" : "#333",
        border: "none",
        borderRadius: "6px 6px 0 0",
        cursor: "pointer",
        fontWeight: isActive ? "bold" : "normal",
        fontSize: "0.95rem",
        transition: "all 0.2s"
      }}
    >
      {tab.icon} {tab.label}
    </button>
  );

  const openTeamManagement = (registrationData) => {
    if (!registrationData) return;
    setHighlightedTeamData(registrationData);
    setActiveTab("teams");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "1.5rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h1 style={{ margin: 0 }}>👨‍💼 Admin Panel - {username}</h1>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={() => navigate("/home")}
              style={{
                padding: "0.5rem 1rem",
                background: "rgba(255,255,255,0.2)",
                color: "white",
                border: "1px solid white",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.3)"}
              onMouseLeave={(e) => e.target.style.background = "rgba(255,255,255,0.2)"}
            >
              ⬅️ Quay Lại
            </button>
            <button
              onClick={() => {
                if (onLogout) {
                  onLogout();
                  navigate("/admin");
                } else {
                  localStorage.removeItem("football_token");
                  localStorage.removeItem("football_role");
                  localStorage.removeItem("football_username");
                  navigate("/admin");
                }
              }}
              style={{
                padding: "0.5rem 1rem",
                background: "rgba(255,0,0,0.3)",
                color: "white",
                border: "1px solid rgba(255,0,0,0.5)",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.background = "rgba(255,0,0,0.5)"}
              onMouseLeave={(e) => e.target.style.background = "rgba(255,0,0,0.3)"}
            >
              🚪 Đăng Xuất
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: "white",
        borderBottom: "2px solid #e0e0e0",
        padding: "0 1rem",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        gap: "0.5rem"
      }}>
        {tabs.map(tab => (
          <TabButton key={tab.id} tab={tab} isActive={activeTab === tab.id} />
        ))}
      </div>

      {/* Content */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        background: "white"
      }}>
        {activeTab === "dashboard" && <AdminDashboard />}
        {activeTab === "teams" && <AdminTeams teamRegistrationData={highlightedTeamData} />}
        {activeTab === "news" && <AdminNews />}
        {activeTab === "registrations" && <AdminTournamentRegistrations onOpenTeams={openTeamManagement} />}
        {activeTab === "matches" && <AdminMatchSchedule />}
        {activeTab === "rankings" && <AdminRankings />}
        {activeTab === "users" && <AdminUserManagement />}
      </div>
    </div>
  );
}
