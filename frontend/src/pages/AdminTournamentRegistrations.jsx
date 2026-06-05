import { useState, useEffect } from "react";

const API = "http://localhost:3001";

const getLogoUrl = (logoUrl) => {
  if (!logoUrl) return "";
  return logoUrl.startsWith("http") ? logoUrl : `${API}${logoUrl}`;
};

export default function AdminTournamentRegistrations({ onOpenTeams }) {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReg, setSelectedReg] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");

  useEffect(() => {
    fetchRegistrations();
  }, [filterStatus, filterType]);

  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      let url = `${API}/tournament-registrations`;
      const params = [];

      if (filterStatus !== "all") params.push(`status=${filterStatus}`);
      if (filterType !== "all") params.push(`tournament_type=${filterType}`);

      if (params.length > 0) url += "?" + params.join("&");

      const res = await fetch(url);
      const data = await res.json();
      setRegistrations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setMsg("❌ Lỗi tải danh sách đơn đăng ký");
      setMsgType("error");
    } finally {
      setLoading(false);
    }
  };

  const getDetailedReg = async (id) => {
    try {
      const res = await fetch(`${API}/tournament-registrations/${id}`);
      const data = await res.json();
      setSelectedReg(data);
    } catch (err) {
      console.error(err);
      setMsg("❌ Lỗi tải chi tiết đơn đăng ký");
      setMsgType("error");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("football_token");
      const res = await fetch(`${API}/tournament-registrations/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (!res.ok) throw new Error("Cập nhật thất bại");

      setMsg(`✅ Cập nhật thành công: ${status}`);
      setMsgType("success");
      if (status === 'APPROVED' && onOpenTeams && selectedReg) {
        onOpenTeams(selectedReg);
      }
      setSelectedReg(null);
      setTimeout(() => fetchRegistrations(), 500);
    } catch (err) {
      setMsg("❌ " + err.message);
      setMsgType("error");
    }
  };

  const deleteRegistration = async (id) => {
    if (!confirm("Bạn chắc chắn muốn xóa đơn đăng ký này?")) return;

    try {
      const token = localStorage.getItem("football_token");
      const res = await fetch(`${API}/tournament-registrations/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (!res.ok) throw new Error("Xóa thất bại");

      setMsg("✅ Xóa đơn đăng ký thành công");
      setMsgType("success");
      setSelectedReg(null);
      setTimeout(() => fetchRegistrations(), 500);
    } catch (err) {
      setMsg("❌ " + err.message);
      setMsgType("error");
    }
  };

  const getTournamentTypeLabel = (type) => {
    const types = {
      'truong': '🏫 Giải Cấp Trường',
      'phuong': '🏘️ Giải Cấp Phường',
      'khac': '⚽ Giải Khác'
    };
    return types[type] || type;
  };

  const getStatusColor = (status) => {
    const colors = {
      'PENDING': '#ffc107',
      'APPROVED': '#28a745',
      'REJECTED': '#dc3545'
    };
    return colors[status] || '#6c757d';
  };

  const getStatusLabel = (status) => {
    const labels = {
      'PENDING': '⏳ Chờ Duyệt',
      'APPROVED': '✅ Phê Duyệt',
      'REJECTED': '❌ Từ Chối'
    };
    return labels[status] || status;
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ marginBottom: "2rem" }}>📋 Quản Lý Đơn Đăng Ký Giải Đấu</h2>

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

      {/* Filters */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1rem",
        marginBottom: "2rem",
        padding: "1rem",
        background: "#f8f9fa",
        borderRadius: "8px"
      }}>
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>
            Lọc theo Trạng Thái
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          >
            <option value="all">Tất cả</option>
            <option value="PENDING">⏳ Chờ Duyệt</option>
            <option value="APPROVED">✅ Phê Duyệt</option>
            <option value="REJECTED">❌ Từ Chối</option>
          </select>
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>
            Lọc theo Loại Giải
          </label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
          >
            <option value="all">Tất cả</option>
            <option value="truong">🏫 Giải Cấp Trường</option>
            <option value="phuong">🏘️ Giải Cấp Phường</option>
            <option value="khac">⚽ Giải Khác</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        {/* List */}
        <div>
          <h3>📝 Danh Sách Đơn Đăng Ký</h3>
          {loading ? (
            <p>🔄 Đang tải...</p>
          ) : registrations.length === 0 ? (
            <p style={{ color: "#999" }}>Không có đơn đăng ký nào</p>
          ) : (
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              maxHeight: "600px",
              overflowY: "auto"
            }}>
              {registrations.map((reg) => (
                <div
                  key={reg.id}
                  onClick={() => getDetailedReg(reg.id)}
                  style={{
                    padding: "1rem",
                    border: selectedReg?.id === reg.id ? "2px solid #667eea" : "1px solid #ddd",
                    borderRadius: "6px",
                    cursor: "pointer",
                    background: selectedReg?.id === reg.id ? "#f0f4ff" : "white",
                    transition: "all 0.2s"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <strong>{reg.team_name}</strong>
                      <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.25rem" }}>
                        {getTournamentTypeLabel(reg.tournament_type)}
                      </div>
                    </div>
                    <span style={{
                      padding: "0.3rem 0.8rem",
                      background: getStatusColor(reg.status),
                      color: "white",
                      borderRadius: "4px",
                      fontSize: "0.85rem"
                    }}>
                      {getStatusLabel(reg.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detail */}
        <div>
          <h3>📋 Chi Tiết Đơn Đăng Ký</h3>
          {selectedReg ? (
            <div style={{
              padding: "1.5rem",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "#f9f9f9",
              maxHeight: "600px",
              overflowY: "auto"
            }}>
              <div style={{ marginBottom: "1rem" }}>
                <strong>ID:</strong> {selectedReg.id}
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Tên Đội:</strong> {selectedReg.team_name}
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Loại Giải:</strong> {getTournamentTypeLabel(selectedReg.tournament_type)}
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Đại Diện:</strong> {selectedReg.representative}
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Điện Thoại:</strong> {selectedReg.phone}
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Số Cầu Thủ:</strong> {selectedReg.member_count}
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Phí đăng ký:</strong> {selectedReg.registration_fee?.toLocaleString('vi-VN') || '500.000'} VNĐ
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <strong>Phương thức thanh toán:</strong> {selectedReg.payment_method === 'momo' ? 'MoMo' : 'Thanh toán sau'}
              </div>
              {selectedReg.payment_code && (
                <div style={{ marginBottom: "1rem" }}>
                  <strong>Mã giao dịch MoMo:</strong> {selectedReg.payment_code}
                </div>
              )}

              {selectedReg.logo_url && (
                <div style={{ marginBottom: "1rem" }}>
                  <strong>Logo đội:</strong>
                  <div style={{ marginTop: '0.5rem' }}>
                    <img
                      src={getLogoUrl(selectedReg.logo_url)}
                      alt="Logo đội"
                      style={{ maxWidth: '220px', maxHeight: '220px', borderRadius: '12px', border: '1px solid #d1d5db' }}
                    />
                  </div>
                </div>
              )}

              {selectedReg.players && selectedReg.players.length > 0 && (
                <div style={{ marginBottom: "1rem" }}>
                  <strong>Danh Sách Cầu Thủ:</strong>
                  <table style={{
                    width: "100%",
                    marginTop: "0.5rem",
                    borderCollapse: "collapse",
                    fontSize: "0.9rem"
                  }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #ddd" }}>
                        <th style={{ textAlign: "left", padding: "0.3rem" }}>Tên</th>
                        <th style={{ textAlign: "center", padding: "0.3rem" }}>Số Áo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedReg.players.map((player, idx) => (
                        <tr key={idx} style={{ borderBottom: "1px solid #eee" }}>
                          <td style={{ padding: "0.3rem" }}>{player.player_name}</td>
                          <td style={{ textAlign: "center", padding: "0.3rem" }}>
                            {player.shirt_number}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div style={{ marginBottom: "1rem" }}>
                <strong>Trạng Thái:</strong>
                <span style={{
                  marginLeft: "0.5rem",
                  padding: "0.3rem 0.8rem",
                  background: getStatusColor(selectedReg.status),
                  color: "white",
                  borderRadius: "4px"
                }}>
                  {getStatusLabel(selectedReg.status)}
                </span>
              </div>

              {selectedReg.status === 'PENDING' && (
                <div style={{
                  display: "flex",
                  gap: "0.5rem",
                  marginTop: "2rem"
                }}>
                  <button
                    onClick={() => updateStatus(selectedReg.id, 'APPROVED')}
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
                    ✅ Phê Duyệt
                  </button>
                  <button
                    onClick={() => updateStatus(selectedReg.id, 'REJECTED')}
                    style={{
                      flex: 1,
                      padding: "0.7rem",
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold"
                    }}
                  >
                    ❌ Từ Chối
                  </button>
                </div>
              )}

              {selectedReg.status !== 'PENDING' && (
                <button
                  onClick={() => updateStatus(selectedReg.id, 'PENDING')}
                  style={{
                    width: "100%",
                    padding: "0.7rem",
                    background: "#ffc107",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    marginBottom: "0.5rem"
                  }}
                >
                  ⏳ Trở Lại Chờ Duyệt
                </button>
              )}

              <button
                onClick={() => onOpenTeams?.(selectedReg)}
                style={{
                  width: "100%",
                  padding: "0.7rem",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  marginBottom: "0.5rem"
                }}
              >
                ⚽ Mở quản lý đội bóng
              </button>

              <button
                onClick={() => deleteRegistration(selectedReg.id)}
                style={{
                  width: "100%",
                  padding: "0.7rem",
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                🗑️ Xóa Đơn Đăng Ký
              </button>
            </div>
          ) : (
            <p style={{ color: "#999", padding: "1rem", background: "#f8f9fa", borderRadius: "4px" }}>
              👈 Chọn một đơn đăng ký để xem chi tiết
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
