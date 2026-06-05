import { useState, useEffect } from "react";

const API = "http://localhost:3001";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRegistrations: 0,
    pendingRegistrations: 0,
    approvedRegistrations: 0,
    rejectedRegistrations: 0,
    totalMatches: 0,
    scheduledMatches: 0,
    liveMatches: 0,
    finishedMatches: 0,
    totalUsers: 0,
    registrationsByType: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("football_token");
      
      // Fetch tournament registrations
      const regRes = await fetch(`${API}/tournament-registrations`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const registrations = await regRes.json();

      // Fetch matches
      const matchRes = await fetch(`${API}/matches1`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const matches = await matchRes.json();

      // Fetch users
      const userRes = await fetch(`${API}/users`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const users = await userRes.json();

      // Calculate statistics
      const regStats = {
        total: registrations.length,
        pending: registrations.filter(r => r.status === 'PENDING').length,
        approved: registrations.filter(r => r.status === 'APPROVED').length,
        rejected: registrations.filter(r => r.status === 'REJECTED').length
      };

      const matchStats = {
        total: matches.length,
        scheduled: matches.filter(m => m.status === 'SCHEDULED').length,
        live: matches.filter(m => m.status === 'LIVE').length,
        finished: matches.filter(m => m.status === 'FINISHED').length
      };

      // Group by tournament type
      const byType = {};
      registrations.forEach(reg => {
        byType[reg.tournament_type] = (byType[reg.tournament_type] || 0) + 1;
      });

      setStats({
        totalRegistrations: regStats.total,
        pendingRegistrations: regStats.pending,
        approvedRegistrations: regStats.approved,
        rejectedRegistrations: regStats.rejected,
        totalMatches: matchStats.total,
        scheduledMatches: matchStats.scheduled,
        liveMatches: matchStats.live,
        finishedMatches: matchStats.finished,
        totalUsers: users.length,
        registrationsByType: byType
      });
    } catch (err) {
      console.error("Error fetching stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <div style={{
      background: color,
      color: "white",
      padding: "1.5rem",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      textAlign: "center",
      minWidth: "150px"
    }}>
      <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{icon}</div>
      <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{value}</div>
      <div style={{ fontSize: "0.85rem", marginTop: "0.5rem", opacity: 0.9 }}>{title}</div>
    </div>
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ marginBottom: "2rem" }}>📊 Dashboard Thống Kê</h2>

      {loading ? (
        <p>🔄 Đang tải thống kê...</p>
      ) : (
        <>
          {/* Registrations Stats */}
          <div style={{ marginBottom: "2rem" }}>
            <h3>🎯 Thống Kê Đơn Đăng Ký Giải Đấu</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
              marginTop: "1rem"
            }}>
              <StatCard
                title="Tổng Đơn"
                value={stats.totalRegistrations}
                icon="📋"
                color="#667eea"
              />
              <StatCard
                title="Chờ Duyệt"
                value={stats.pendingRegistrations}
                icon="⏳"
                color="#ffc107"
              />
              <StatCard
                title="Phê Duyệt"
                value={stats.approvedRegistrations}
                icon="✅"
                color="#28a745"
              />
              <StatCard
                title="Từ Chối"
                value={stats.rejectedRegistrations}
                icon="❌"
                color="#dc3545"
              />
            </div>

            {/* By Tournament Type */}
            {Object.keys(stats.registrationsByType).length > 0 && (
              <div style={{
                marginTop: "2rem",
                padding: "1.5rem",
                background: "#f8f9fa",
                borderRadius: "8px"
              }}>
                <h4>📈 Theo Loại Giải Đấu</h4>
                <table style={{ width: "100%", marginTop: "1rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #ddd" }}>
                      <th style={{ textAlign: "left", padding: "0.5rem" }}>Loại Giải</th>
                      <th style={{ textAlign: "center", padding: "0.5rem" }}>Số Đơn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(stats.registrationsByType).map(([type, count]) => (
                      <tr key={type} style={{ borderBottom: "1px solid #eee" }}>
                        <td style={{ padding: "0.5rem" }}>
                          {type === 'truong' ? 'Giải Cấp Trường' : type === 'phuong' ? 'Giải Cấp Phường' : 'Giải Khác'}
                        </td>
                        <td style={{ textAlign: "center", padding: "0.5rem", fontWeight: "bold" }}>
                          {count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Matches Stats */}
          <div style={{ marginBottom: "2rem" }}>
            <h3>⚽ Thống Kê Lịch Thi Đấu</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
              marginTop: "1rem"
            }}>
              <StatCard
                title="Tổng Trận"
                value={stats.totalMatches}
                icon="🏟️"
                color="#667eea"
              />
              <StatCard
                title="Sắp Diễn Ra"
                value={stats.scheduledMatches}
                icon="📅"
                color="#17a2b8"
              />
              <StatCard
                title="Đang Diễn Ra"
                value={stats.liveMatches}
                icon="🔴"
                color="#fd7e14"
              />
              <StatCard
                title="Đã Kết Thúc"
                value={stats.finishedMatches}
                icon="🏁"
                color="#6c757d"
              />
            </div>
          </div>

          {/* System Stats */}
          <div>
            <h3>👥 Thống Kê Hệ Thống</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
              marginTop: "1rem"
            }}>
              <StatCard
                title="Tổng Tài Khoản"
                value={stats.totalUsers}
                icon="👤"
                color="#764ba2"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
