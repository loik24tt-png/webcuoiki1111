import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:3001";

const getFullLogoUrl = (logoUrl) => {
  if (!logoUrl) return "";
  return logoUrl.startsWith("http") ? logoUrl : `${API_URL}${logoUrl}`;
};

const getTournamentTypeLabel = (type) => {
  const types = {
    'truong': 'Giải Cấp Trường',
    'phuong': 'Giải Cấp Phường',
    'khac': 'Giải Khác',
    'sinhvien': 'Giải Sinh Viên'
  };
  return types[type] || '';
};

export default function AdminTeams({ teamRegistrationData }) {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("list");
  const [highlightedTeamName, setHighlightedTeamName] = useState("");
  const [createdTeamId, setCreatedTeamId] = useState(null);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    tournament_type: "phuong",
    coach: "",
    stadium: "",
    logo: "",
    logo_type: "academy",
    type_label: "",
    matches: 0,
    goals: 0,
    conceded: 0,
    points: 0,
    form: "W-D-L"
  });

  const token = localStorage.getItem("football_token");

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/teams1`);
      if (!res.ok) throw new Error("Không thể lấy dữ liệu đội bóng");
      const data = await res.json();
      setTeams(data);
    } catch (err) {
      console.error("Fetch teams error:", err);
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  useEffect(() => {
    if (teamRegistrationData) {
      setActiveSection("add");
      setHighlightedTeamName(teamRegistrationData.team_name || teamRegistrationData.name || "");
      setMessage("Đang lưu thông tin đội bóng lên hệ thống...");
      (async () => {
        try {
          const res = await fetch(`${API_URL}/api/teams1/from-registration`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(teamRegistrationData)
          });

          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.message || "Lỗi lưu đội bóng tự động");
          }

          setCreatedTeamId(data.team?.id || null);
          setMessage("✅ Thông tin đội bóng đã được lưu tự động. Bạn có thể chỉnh sửa rồi nhấn Lưu lại.");
          setFormData({
            name: data.team.name || teamRegistrationData.team_name || "",
            tournament_type: data.team.tournament_type || teamRegistrationData.tournament_type || "phuong",
            coach: data.team.coach || teamRegistrationData.representative || "",
            stadium: data.team.stadium || "",
            logo: data.team.logo || teamRegistrationData.logo_url || "",
            logo_type: data.team.logo_type || "academy",
            type_label: data.team.type_label || getTournamentTypeLabel(teamRegistrationData.tournament_type || "phuong"),
            matches: data.team.matches ?? 0,
            goals: data.team.goals ?? 0,
            conceded: data.team.conceded ?? 0,
            points: data.team.points ?? 0,
            form: data.team.form || "W-D-L"
          });
          fetchTeams();
          localStorage.setItem("teams_updated", Date.now().toString());
          window.dispatchEvent(new Event("teamsUpdated"));
        } catch (err) {
          console.error(err);
          setMessage("⚠️ Không thể lưu tự động đội bóng. Bạn vẫn có thể chỉnh sửa và lưu thủ công.");
          setFormData({
            name: teamRegistrationData.team_name || teamRegistrationData.name || "",
            tournament_type: teamRegistrationData.tournament_type || "phuong",
            coach: teamRegistrationData.representative || "",
            stadium: "",
            logo: teamRegistrationData.logo_url || "",
            logo_type: "academy",
            type_label: getTournamentTypeLabel(teamRegistrationData.tournament_type || "phuong"),
            matches: 0,
            goals: 0,
            conceded: 0,
            points: 0,
            form: "W-D-L"
          });
        }
      })();
    }
  }, [teamRegistrationData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "matches" || name === "goals" || name === "conceded" || name === "points"
        ? Number(value)
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.tournament_type.trim()) {
      alert("Vui lòng nhập tên đội bóng và loại giải");
      return;
    }

    try {
      const url = createdTeamId ? `${API_URL}/api/teams1/${createdTeamId}` : `${API_URL}/api/teams1`;
      const method = createdTeamId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Lỗi server");
      }

      const successMessage = createdTeamId ? "✅ Cập nhật đội bóng thành công" : "✅ Thêm đội bóng thành công";
      alert(successMessage);
      setActiveSection("list");
      setCreatedTeamId(null);
      setMessage("");
      setFormData({
        name: "",
        tournament_type: "phuong",
        coach: "",
        stadium: "",
        logo: "",
        logo_type: "academy",
        type_label: "",
        matches: 0,
        goals: 0,
        conceded: 0,
        points: 0,
        form: "W-D-L"
      });
      fetchTeams();
      localStorage.setItem("teams_updated", Date.now().toString());
      window.dispatchEvent(new Event("teamsUpdated"));
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.message || "Lỗi khi lưu đội bóng"));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa đội bóng này?")) return;

    try {
      const res = await fetch(`${API_URL}/api/teams1/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Lỗi xóa đội bóng");
      }
      alert("✅ Xóa đội bóng thành công");
      fetchTeams();
      localStorage.setItem("teams_updated", Date.now().toString());
      window.dispatchEvent(new Event("teamsUpdated"));
    } catch (err) {
      console.error(err);
      alert("❌ " + (err.message || "Lỗi khi xóa đội bóng"));
    }
  };

  const handleCancel = () => {
    setActiveSection("list");
    setFormData({
      name: "",
      tournament_type: "phuong",
      coach: "",
      stadium: "",
      logo: "",
      logo_type: "academy",
      type_label: "",
      matches: 0,
      goals: 0,
      conceded: 0,
      points: 0,
      form: "W-D-L"
    });
  };

  return (
    <div style={{ padding: "2rem", background: "#fff" }}>
      <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>⚽ Quản Lý Đội Bóng</h2>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <p style={{ margin: 0, color: "#555" }}>
          Tổng số đội: <strong>{teams.length}</strong>
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveSection("list")}
            style={{
              padding: "0.85rem 1.2rem",
              background: activeSection === "list" ? "#3b82f6" : "#f1f5f9",
              color: activeSection === "list" ? "white" : "#334155",
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "700"
            }}
          >
            📋 Danh sách / Xóa
          </button>
          <button
            onClick={() => setActiveSection("add")}
            style={{
              padding: "0.85rem 1.2rem",
              background: activeSection === "add" ? "#16a34a" : "#f1f5f9",
              color: activeSection === "add" ? "white" : "#334155",
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "700"
            }}
          >
            ➕ Thêm đội bóng
          </button>
        </div>
      </div>
      {message && (
        <div style={{
          margin: "0 0 1rem",
          padding: "1rem",
          borderRadius: "10px",
          background: message.startsWith('✅') ? '#d1fae5' : '#fef3c7',
          color: message.startsWith('✅') ? '#166534' : '#92400e',
          border: message.startsWith('✅') ? '1px solid #86efac' : '1px solid #fcd34d'
        }}>
          {message}
        </div>
      )}
      {teamRegistrationData && (
        <div style={{
          margin: "0 0 1rem",
          padding: "1rem",
          borderRadius: "10px",
          background: "#e0f2fe",
          color: "#0c4a6e",
          border: "1px solid #bae6fd"
        }}>
          <div style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
            ✅ Dữ liệu đăng ký đã phê duyệt từ giải đấu
          </div>
          <div style={{ display: "grid", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <div><strong>Tên đội:</strong> {teamRegistrationData.team_name}</div>
            <div><strong>Loại giải:</strong> {getTournamentTypeLabel(teamRegistrationData.tournament_type)}</div>
            <div><strong>Đại diện:</strong> {teamRegistrationData.representative || "-"}</div>
            <div><strong>Điện thoại:</strong> {teamRegistrationData.phone || "-"}</div>
            <div><strong>Số cầu thủ:</strong> {teamRegistrationData.member_count || "-"}</div>
          </div>
          {teamRegistrationData.logo_url && (
            <div style={{ marginBottom: "0.75rem" }}>
              <strong>Logo đội:</strong>
              <div style={{ marginTop: "0.5rem", maxWidth: "200px" }}>
                <img src={getFullLogoUrl(teamRegistrationData.logo_url)} alt="Logo đội" style={{ width: "100%", borderRadius: "10px", border: "1px solid #cbd5e1" }} />
              </div>
            </div>
          )}
          {teamRegistrationData.players && teamRegistrationData.players.length > 0 && (
            <div style={{ marginBottom: "0.75rem" }}>
              <strong>Danh sách cầu thủ đăng ký:</strong>
              <ul style={{ marginTop: "0.5rem", paddingLeft: "1.25rem" }}>
                {teamRegistrationData.players.map((player, index) => (
                  <li key={index}>{player.player_name} - Số áo {player.shirt_number}</li>
                ))}
              </ul>
            </div>
          )}
          <div style={{ marginTop: "0.75rem", fontStyle: "italic" }}>
            Thông tin này đã được tự động điền vào form bên dưới. Bạn có thể chỉnh sửa trước khi lưu.
          </div>
        </div>
      )}

      {activeSection === "add" && (
        <div style={{ marginBottom: "2rem", border: "1px solid #ddd", borderRadius: "12px", padding: "1.5rem", background: "#f7fafc" }}>
          <h3 style={{ marginTop: 0 }}>➕ Thêm đội bóng mới</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Tên đội bóng</label>
                <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Tên đội" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Loại giải</label>
                <select name="tournament_type" value={formData.tournament_type} onChange={handleInputChange} style={inputStyle}>
                  <option value="phuong">Phường</option>
                  <option value="sinhvien">Sinh viên</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Huấn luyện viên</label>
                <input name="coach" value={formData.coach} onChange={handleInputChange} placeholder="Coach" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Sân nhà</label>
                <input name="stadium" value={formData.stadium} onChange={handleInputChange} placeholder="Sân nhà" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Logo URL</label>
                <input name="logo" value={formData.logo} onChange={handleInputChange} placeholder="Đường dẫn ảnh logo" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Kiểu logo</label>
                <select name="logo_type" value={formData.logo_type} onChange={handleInputChange} style={inputStyle}>
                  <option value="academy">academy</option>
                  <option value="modern">modern</option>
                  <option value="warrior">warrior</option>
                  <option value="royal">royal</option>
                  <option value="shield">shield</option>
                  <option value="star">star</option>
                  <option value="coffee">coffee</option>
                  <option value="forest">forest</option>
                  <option value="global">global</option>
                  <option value="steel">steel</option>
                  <option value="wave">wave</option>
                  <option value="mountain">mountain</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Nhãn loại</label>
                <input name="type_label" value={formData.type_label} onChange={handleInputChange} placeholder="Ví dụ: Giải Phường" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Trận</label>
                <input name="matches" type="number" min="0" value={formData.matches} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Bàn thắng</label>
                <input name="goals" type="number" min="0" value={formData.goals} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Bàn thua</label>
                <input name="conceded" type="number" min="0" value={formData.conceded} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Điểm</label>
                <input name="points" type="number" min="0" value={formData.points} onChange={handleInputChange} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: "700", marginBottom: "0.5rem" }}>Phong độ</label>
                <input name="form" value={formData.form} onChange={handleInputChange} placeholder="W-D-L" style={inputStyle} />
              </div>
            </div>

            <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button type="submit" style={{ ...submitButtonStyle, background: "#10b981" }}>Lưu</button>
              <button type="button" onClick={handleCancel} style={{ ...submitButtonStyle, background: "#ef4444" }}>Hủy</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f1f5f9" }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Tên đội</th>
              <th style={thStyle}>Giải</th>
              <th style={thStyle}>HLV</th>
              <th style={thStyle}>Sân</th>
              <th style={thStyle}>Trận</th>
              <th style={thStyle}>Điểm</th>
              <th style={thStyle}>Tác vụ</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="8" style={{ padding: "1rem", textAlign: "center" }}>Đang tải...</td></tr>
            ) : teams.length === 0 ? (
              <tr><td colSpan="8" style={{ padding: "1rem", textAlign: "center" }}>Không có dữ liệu đội bóng</td></tr>
            ) : (
              teams.map(team => (
                <tr
                  key={team.id}
                  style={{
                    borderTop: "1px solid #e5e7eb",
                    background: team.name === highlightedTeamName ? "#f8fafc" : "transparent"
                  }}
                >
                  <td style={tdStyle}>{team.id}</td>
                  <td style={tdStyle}>
                    <Link to={`/doibong/${team.id}`} style={detailLinkStyle}>{team.name}</Link>
                  </td>
                  <td style={tdStyle}>{team.tournament_type}</td>
                  <td style={tdStyle}>{team.coach || "-"}</td>
                  <td style={tdStyle}>{team.stadium || "-"}</td>
                  <td style={tdStyle}>{team.matches ?? 0}</td>
                  <td style={tdStyle}>{team.points ?? 0}</td>
                  <td style={tdStyle}>
                    <Link to={`/doibong/${team.id}`} style={{ ...actionButtonStyle, background: "#3b82f6", textDecoration: "none" }}>Chi tiết</Link>
                    <button onClick={() => handleDelete(team.id)} style={{ ...actionButtonStyle, background: "#ef4444" }}>Xóa</button>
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

const inputStyle = {
  width: "100%",
  padding: "0.85rem",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "0.95rem",
  boxSizing: "border-box"
};

const submitButtonStyle = {
  padding: "0.9rem 1.3rem",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer",
  fontWeight: "700"
};

const thStyle = {
  textAlign: "left",
  padding: "1rem",
  color: "#334155",
  fontWeight: "700",
  fontSize: "0.95rem"
};

const tdStyle = {
  padding: "1rem",
  color: "#475569",
  fontSize: "0.95rem",
  verticalAlign: "middle"
};

const actionButtonStyle = {
  marginRight: "0.5rem",
  padding: "0.5rem 0.8rem",
  borderRadius: "6px",
  border: "none",
  color: "white",
  background: "#2563eb",
  cursor: "pointer",
  fontSize: "0.85rem",
  fontWeight: "700",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center"
};

const detailLinkStyle = {
  color: "#1d4ed8",
  fontWeight: "700",
  textDecoration: "none"
};
