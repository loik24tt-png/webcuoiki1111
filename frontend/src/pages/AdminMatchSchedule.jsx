import { useState, useEffect } from "react";

const API = "http://localhost:3001";

export default function AdminMatchSchedule() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMatch, setEditingMatch] = useState(null);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [formData, setFormData] = useState({
    id: "",
    tournament_id: "",
    round_name: "",
    home_team: "",
    away_team: "",
    home_score: "",
    away_score: "",
    match_datetime: "",
    status: "SCHEDULED"
  });

  useEffect(() => {
    fetchMatches();
  }, [filterStatus]);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      let url = `${API}/matches1`;
      const res = await fetch(url);
      const data = await res.json();
      
      let filtered = Array.isArray(data) ? data : [];
      if (filterStatus !== "all") {
        filtered = filtered.filter(m => m.status === filterStatus);
      }
      
      setMatches(filtered);
    } catch (err) {
      console.error(err);
      setMsg("❌ Lỗi tải danh sách trận đấu");
      setMsgType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!formData.id || !formData.home_team || !formData.away_team || !formData.match_datetime) {
      setMsg("⚠️ Vui lòng nhập đầy đủ thông tin bắt buộc");
      setMsgType("error");
      return;
    }

    try {
      const token = localStorage.getItem("football_token");
      const method = editingMatch ? "PUT" : "POST";
      const url = editingMatch ? `${API}/matches1/${editingMatch.id}` : `${API}/matches1`;

      const payload = {
        ...formData,
        home_score: formData.home_score ? parseInt(formData.home_score) : null,
        away_score: formData.away_score ? parseInt(formData.away_score) : null
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Lỗi xử lý");

      setMsg(editingMatch ? "✅ Cập nhật trận đấu thành công" : "✅ Thêm trận đấu thành công");
      setMsgType("success");
      setShowForm(false);
      setEditingMatch(null);
      setFormData({
        id: "",
        tournament_id: "",
        round_name: "",
        home_team: "",
        away_team: "",
        home_score: "",
        away_score: "",
        match_datetime: "",
        status: "SCHEDULED"
      });
      setTimeout(() => fetchMatches(), 500);
    } catch (err) {
      setMsg("❌ " + err.message);
      setMsgType("error");
    }
  };

  const handleEdit = (match) => {
    setEditingMatch(match);
    setFormData({
      id: match.id,
      tournament_id: match.tournament_id,
      round_name: match.round_name,
      home_team: match.home_team,
      away_team: match.away_team,
      home_score: match.home_score || "",
      away_score: match.away_score || "",
      match_datetime: match.match_datetime,
      status: match.status
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Bạn chắc chắn muốn xóa trận đấu này?")) return;

    try {
      const token = localStorage.getItem("football_token");
      const res = await fetch(`${API}/matches1/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Xóa thất bại");

      setMsg("✅ Xóa trận đấu thành công");
      setMsgType("success");
      setTimeout(() => fetchMatches(), 500);
    } catch (err) {
      setMsg("❌ " + err.message);
      setMsgType("error");
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'SCHEDULED': '#17a2b8',
      'LIVE': '#fd7e14',
      'FINISHED': '#6c757d'
    };
    return colors[status] || '#6c757d';
  };

  const getStatusLabel = (status) => {
    const labels = {
      'SCHEDULED': '📅 Sắp Diễn Ra',
      'LIVE': '🔴 Đang Diễn Ra',
      'FINISHED': '🏁 Đã Kết Thúc'
    };
    return labels[status] || status;
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ marginBottom: "2rem" }}>⚽ Quản Lý Lịch Thi Đấu</h2>

      {msg && (
        <div style={{
          padding: "1rem",
          marginBottom: "1rem",
          background: msgType === "success" ? "#d4edda" : "#f8d7da",
          color: msgType === "success" ? "#155724" : "#721c24",
          borderRadius: "4px"
        }}>
          {msg}
        </div>
      )}

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "2rem",
        gap: "1rem"
      }}>
        <div>
          <label style={{ marginRight: "1rem", fontWeight: "bold" }}>
            Lọc theo Trạng Thái:
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              padding: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          >
            <option value="all">Tất cả</option>
            <option value="SCHEDULED">📅 Sắp Diễn Ra</option>
            <option value="LIVE">🔴 Đang Diễn Ra</option>
            <option value="FINISHED">🏁 Đã Kết Thúc</option>
          </select>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingMatch(null);
            setFormData({
              id: "",
              tournament_id: "",
              round_name: "",
              home_team: "",
              away_team: "",
              home_score: "",
              away_score: "",
              match_datetime: "",
              status: "SCHEDULED"
            });
          }}
          style={{
            padding: "0.7rem 1.5rem",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          {showForm ? "✕ Hủy" : "➕ Thêm Trận Đấu"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={{
          padding: "1.5rem",
          background: "#f8f9fa",
          borderRadius: "8px",
          marginBottom: "2rem",
          border: "1px solid #ddd"
        }}>
          <h3>{editingMatch ? "✏️ Sửa Trận Đấu" : "➕ Thêm Trận Đấu Mới"}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1rem"
            }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  ID Trận *
                </label>
                <input
                  type="text"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  disabled={editingMatch}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    opacity: editingMatch ? 0.6 : 1
                  }}
                  placeholder="VD: M001"
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  ID Giải Đấu
                </label>
                <input
                  type="text"
                  value={formData.tournament_id}
                  onChange={(e) => setFormData({ ...formData, tournament_id: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                  placeholder="VD: T001"
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Vòng Đấu
                </label>
                <input
                  type="text"
                  value={formData.round_name}
                  onChange={(e) => setFormData({ ...formData, round_name: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                  placeholder="VD: Vòng 1, Bán kết, Chung kết"
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Trạng Thái
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                >
                  <option value="SCHEDULED">📅 Sắp Diễn Ra</option>
                  <option value="LIVE">🔴 Đang Diễn Ra</option>
                  <option value="FINISHED">🏁 Đã Kết Thúc</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Đội Nhà *
                </label>
                <input
                  type="text"
                  value={formData.home_team}
                  onChange={(e) => setFormData({ ...formData, home_team: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                  placeholder="Tên đội nhà"
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Đội Khách *
                </label>
                <input
                  type="text"
                  value={formData.away_team}
                  onChange={(e) => setFormData({ ...formData, away_team: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                  placeholder="Tên đội khách"
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Bàn Thắng Đội Nhà
                </label>
                <input
                  type="number"
                  value={formData.home_score}
                  onChange={(e) => setFormData({ ...formData, home_score: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Bàn Thắng Đội Khách
                </label>
                <input
                  type="number"
                  value={formData.away_score}
                  onChange={(e) => setFormData({ ...formData, away_score: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>
                  Ngày & Giờ Thi Đấu *
                </label>
                <input
                  type="datetime-local"
                  value={formData.match_datetime}
                  onChange={(e) => setFormData({ ...formData, match_datetime: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: "0.7rem",
                  background: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                {editingMatch ? "💾 Cập Nhật" : "➕ Thêm"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingMatch(null);
                }}
                style={{
                  flex: 1,
                  padding: "0.7rem",
                  background: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Hủy
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <h3>📋 Danh Sách Trận Đấu</h3>
      {loading ? (
        <p>🔄 Đang tải...</p>
      ) : matches.length === 0 ? (
        <p style={{ color: "#999" }}>Không có trận đấu nào</p>
      ) : (
        <div style={{
          overflowX: "auto"
        }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            border: "1px solid #ddd"
          }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: "0.8rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>ID</th>
                <th style={{ padding: "0.8rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Vòng</th>
                <th style={{ padding: "0.8rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Đội Nhà</th>
                <th style={{ padding: "0.8rem", textAlign: "center", borderBottom: "2px solid #ddd" }}>Tỷ Số</th>
                <th style={{ padding: "0.8rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Đội Khách</th>
                <th style={{ padding: "0.8rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Thời Gian</th>
                <th style={{ padding: "0.8rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Trạng Thái</th>
                <th style={{ padding: "0.8rem", textAlign: "center", borderBottom: "2px solid #ddd" }}>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((match) => (
                <tr key={match.id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: "0.8rem" }}>{match.id}</td>
                  <td style={{ padding: "0.8rem" }}>{match.round_name}</td>
                  <td style={{ padding: "0.8rem" }}>{match.home_team}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center", fontWeight: "bold" }}>
                    {match.home_score !== null && match.away_score !== null
                      ? `${match.home_score} - ${match.away_score}`
                      : "-"}
                  </td>
                  <td style={{ padding: "0.8rem" }}>{match.away_team}</td>
                  <td style={{ padding: "0.8rem", fontSize: "0.9rem" }}>
                    {new Date(match.match_datetime).toLocaleString("vi-VN")}
                  </td>
                  <td style={{ padding: "0.8rem" }}>
                    <span style={{
                      padding: "0.3rem 0.8rem",
                      background: getStatusColor(match.status),
                      color: "white",
                      borderRadius: "4px",
                      fontSize: "0.85rem"
                    }}>
                      {getStatusLabel(match.status)}
                    </span>
                  </td>
                  <td style={{ padding: "0.8rem", textAlign: "center" }}>
                    <button
                      onClick={() => handleEdit(match)}
                      style={{
                        padding: "0.4rem 0.8rem",
                        background: "#ffc107",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        marginRight: "0.5rem"
                      }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(match.id)}
                      style={{
                        padding: "0.4rem 0.8rem",
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer"
                      }}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
