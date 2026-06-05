import { useState, useEffect, useMemo } from "react";

const API = "http://localhost:3001";

export default function AdminRankings() {
  const [standings, setStandings] = useState([]);
  const [scorers, setScorers] = useState([]);
  const [assists, setAssists] = useState([]);
  const [yellowCards, setYellowCards] = useState([]);
  const [redCards, setRedCards] = useState([]);
  const [matchEvents, setMatchEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("standings");
  const [refreshing, setRefreshing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState(""); // 'standings', 'scorer', 'assist', 'card'
  const [isAdmin, setIsAdmin] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    logo_type: "",
    matches: 0,
    points: 0,
    goals: 0,
    conceded: 0,
    form: "",
    player_name: "",
    team_name: "",
    event_type: "",
    match_id: "",
    minute: ""
  });

  useEffect(() => {
    const role = localStorage.getItem("football_role");
    const isAdminUser = role === "admin";
    console.log('📋 IsAdmin check:', { role, isAdminUser });
    setIsAdmin(isAdminUser);
    fetchRankingsData();
  }, []);

  const fetchRankingsData = async () => {
    try {
      setRefreshing(true);
      setLoading(true);
      const token = localStorage.getItem("football_token");

      const [standingsRes, scorersRes, assistsRes, yellowRes, redRes, eventsRes] = await Promise.all([
        fetch(`${API}/standings`, {
          headers: { "Authorization": `Bearer ${token}` }
        }),
        fetch(`${API}/scorers`, {
          headers: { "Authorization": `Bearer ${token}` }
        }),
        fetch(`${API}/assists`, {
          headers: { "Authorization": `Bearer ${token}` }
        }),
        fetch(`${API}/yellow-cards`, {
          headers: { "Authorization": `Bearer ${token}` }
        }),
        fetch(`${API}/red-cards`, {
          headers: { "Authorization": `Bearer ${token}` }
        }),
        fetch(`${API}/match-events`, {
          headers: { "Authorization": `Bearer ${token}` }
        })
      ]);

      const standingsData = await standingsRes.json();
      const scorersData = await scorersRes.json();
      const assistsData = await assistsRes.json();
      const yellowData = await yellowRes.json();
      const redData = await redRes.json();
      const eventsData = await eventsRes.json();

      setStandings(Array.isArray(standingsData) ? standingsData : []);
      setScorers(Array.isArray(scorersData) ? scorersData : []);
      setAssists(Array.isArray(assistsData) ? assistsData : []);
      setYellowCards(Array.isArray(yellowData) ? yellowData : []);
      setRedCards(Array.isArray(redData) ? redData : []);
      setMatchEvents(Array.isArray(eventsData) ? eventsData : []);

      console.log("✅ Dados de classificação carregados!");
    } catch (err) {
      console.error("❌ Erro ao carregar dados de classificação:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const openAddModal = (type) => {
    console.log('🔥 openAddModal called with type:', type);
    setModalType(type);
    setEditingItem(null);
    if (type === "standings") {
      setFormData({
        name: "",
        logo_type: "",
        matches: 0,
        points: 0,
        goals: 0,
        conceded: 0,
        form: ""
      });
    } else {
      setFormData({
        player_name: "",
        team_name: "",
        event_type: type === "scorer" ? "goal" : type === "assist" ? "assist" : type === "yellow" ? "yellow_card" : "red_card",
        match_id: "",
        minute: ""
      });
    }
    setShowModal(true);
  };

  const openEditModal = (item, type) => {
    setModalType(type);
    setEditingItem(item);
    if (type === "standings") {
      setFormData({
        name: item.name,
        logo_type: item.logo_type || "",
        matches: item.matches || 0,
        points: item.points || 0,
        goals: item.goals || 0,
        conceded: item.conceded || 0,
        form: item.form || ""
      });
    } else {
      // Map type to event_type
      let eventType = item.event_type || item.type || "";
      if (!eventType) {
        if (type === "scorer") eventType = "goal";
        else if (type === "assist") eventType = "assist";
        else if (type === "yellow") eventType = "yellow_card";
        else if (type === "red") eventType = "red_card";
      }
      
      // Handle minute field - 0 should not become empty string!
      const minuteValue = item.minute !== null && item.minute !== undefined ? item.minute : "";
      
      setFormData({
        player_name: item.player_name || "",
        team_name: item.team_name || "",
        event_type: eventType,
        match_id: item.match_id || "",
        minute: minuteValue
      });
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (["matches", "points", "goals", "conceded", "minute"].includes(name)) {
      // For numeric fields: if empty string, keep empty string (not 0)
      // This allows proper null handling in handleSave
      const numValue = value === "" ? "" : parseInt(value) || 0;
      setFormData(prev => ({
        ...prev,
        [name]: numValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("football_token");
      
      if (modalType === "standings") {
        if (!formData.name || formData.name.trim() === "") {
          alert("⚠️ Vui lòng nhập tên đội");
          return;
        }

        // Prepare data for standings
        const standingsData = {
          name: formData.name,
          logo_type: formData.logo_type || "",
          matches: parseInt(formData.matches) || 0,
          points: parseInt(formData.points) || 0,
          goals: parseInt(formData.goals) || 0,
          conceded: parseInt(formData.conceded) || 0,
          form: formData.form || ""
        };

        if (editingItem) {
          const res = await fetch(`${API}/standings/${editingItem.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(standingsData)
          });
          const data = await res.json();
          if (res.ok) {
            alert("✅ Cập nhật thành công!");
          } else {
            alert("❌ Lỗi cập nhật: " + (data.error || "Không xác định"));
          }
        } else {
          const res = await fetch(`${API}/standings`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(standingsData)
          });
          const data = await res.json();
          if (res.ok) {
            alert("✅ Thêm thành công!");
          } else {
            alert("❌ Lỗi thêm: " + (data.error || "Không xác định"));
          }
        }
      } else {
        // Validate event fields
        if (!formData.player_name || formData.player_name.trim() === "") {
          alert("⚠️ Vui lòng nhập tên cầu thủ");
          return;
        }
        if (!formData.team_name || formData.team_name.trim() === "") {
          alert("⚠️ Vui lòng nhập tên đội");
          return;
        }
        if (!formData.event_type || formData.event_type.trim() === "") {
          alert("⚠️ Vui lòng chọn loại sự kiện");
          return;
        }

        // Prepare data for match events - ensure minute is null or a number
        const rawMinute = formData.minute;
        console.log("🔍 Raw minute value:", { rawMinute, type: typeof rawMinute });
        
        const parsedMinute = (formData.minute !== null && formData.minute !== undefined && formData.minute !== "") ? parseInt(formData.minute) : null;
        console.log("🔢 Parsed minute value:", { parsedMinute, type: typeof parsedMinute });
        
        const eventData = {
          match_id: formData.match_id && formData.match_id !== "" ? parseInt(formData.match_id) : null,
          player_name: formData.player_name.trim(),
          team_name: formData.team_name.trim(),
          event_type: formData.event_type.trim(),
          minute: parsedMinute
        };

        console.log("📤 Gửi dữ liệu sự kiện:", eventData);

        // Sự kiện (scorer, assist, card)
        if (editingItem) {
          const res = await fetch(`${API}/match-events/${editingItem.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(eventData)
          });
          const data = await res.json();
          if (res.ok) {
            alert("✅ Cập nhật thành công!");
          } else {
            alert("❌ Lỗi cập nhật: " + (data.error || "Không xác định"));
          }
        } else {
          const res = await fetch(`${API}/match-events`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(eventData)
          });
          const data = await res.json();
          if (res.ok) {
            alert("✅ Thêm thành công!");
          } else {
            alert("❌ Lỗi thêm: " + (data.error || "Không xác định"));
          }
        }
      }
      setShowModal(false);
      fetchRankingsData();
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Lỗi: " + err.message);
    }
  };

  const handleDelete = async (item, type) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa?")) return;

    try {
      const token = localStorage.getItem("football_token");
      let url, id;

      if (type === "standings") {
        url = `${API}/standings/${item.id}`;
        id = item.id;
      } else {
        url = `${API}/match-events/${item.id}`;
        id = item.id;
      }

      const res = await fetch(url, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (res.ok) {
        alert("✅ Xóa thành công!");
        fetchRankingsData();
      } else {
        alert("❌ Lỗi xóa!");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Lỗi!");
    }
  };

  const TabButton = ({ id, label, icon, isActive }) => (
    <button
      onClick={() => setActiveTab(id)}
      style={{
        padding: "0.8rem 1.2rem",
        background: isActive ? "#667eea" : "#e0e0e0",
        color: isActive ? "white" : "#333",
        border: "none",
        cursor: "pointer",
        fontWeight: isActive ? "bold" : "normal",
        fontSize: "0.9rem",
        transition: "all 0.2s"
      }}
    >
      {icon} {label}
    </button>
  );

  const StandingsTable = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h3 style={{ margin: 0, color: "#333" }}>📊 Bảng Xếp Hạng Các Đội</h3>
        {isAdmin && (
          <button
            onClick={() => openAddModal("standings")}
            style={{
              padding: "0.6rem 1rem",
              background: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            ➕ Thêm Đội
          </button>
        )}
      </div>
      <div style={{
        overflowX: "auto",
        background: "white",
        borderRadius: "8px",
        padding: "1rem"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "0.9rem"
        }}>
          <thead>
            <tr style={{ background: "#667eea", color: "white" }}>
              <th style={{ padding: "0.8rem", textAlign: "left" }}>Hạng</th>
              <th style={{ padding: "0.8rem", textAlign: "left" }}>Đội</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Trận</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Điểm</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>BT</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>BA</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {standings.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ padding: "1rem", textAlign: "center", color: "#999" }}>
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              standings.map((team, idx) => (
                <tr key={team.id || idx} style={{
                  background: idx % 2 === 0 ? "#f9f9f9" : "white",
                  borderBottom: "1px solid #e0e0e0"
                }}>
                  <td style={{ padding: "0.8rem", fontWeight: "bold", color: "#667eea" }}>{idx + 1}</td>
                  <td style={{ padding: "0.8rem", fontWeight: "bold" }}>{team.name}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center" }}>{team.matches || 0}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center", fontWeight: "bold" }}>{team.points || 0}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center" }}>{team.goals || 0}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center" }}>{team.conceded || 0}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center", whiteSpace: "nowrap" }}>
                    {isAdmin ? (
                      <>
                        <button
                          onClick={() => openEditModal(team, "standings")}
                          style={{
                            padding: "0.4rem 0.8rem",
                            background: "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.85rem",
                            marginRight: "0.5rem"
                          }}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(team, "standings")}
                          style={{
                            padding: "0.4rem 0.8rem",
                            background: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.85rem"
                          }}
                        >
                          🗑️
                        </button>
                      </>
                    ) : (
                      <span style={{ color: "#999", fontSize: "0.85rem" }}>-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const ScorersTable = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h3 style={{ margin: 0, color: "#333" }}>⚽ Vua Phá Lưới</h3>
        {isAdmin && (
          <button
            onClick={() => openAddModal("scorer")}
            style={{
              padding: "0.6rem 1rem",
              background: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            ➕ Thêm
          </button>
        )}
      </div>
      <div style={{
        overflowX: "auto",
        background: "white",
        borderRadius: "8px",
        padding: "1rem"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "0.9rem"
        }}>
          <thead>
            <tr style={{ background: "#28a745", color: "white" }}>
              <th style={{ padding: "0.8rem", textAlign: "left" }}>Cầu Thủ</th>
              <th style={{ padding: "0.8rem", textAlign: "left" }}>Đội</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Bàn</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {scorers.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: "1rem", textAlign: "center", color: "#999" }}>
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              scorers.slice(0, 20).map((scorer, idx) => (
                <tr key={idx} style={{
                  background: idx % 2 === 0 ? "#f9f9f9" : "white",
                  borderBottom: "1px solid #e0e0e0"
                }}>
                  <td style={{ padding: "0.8rem" }}>{scorer.player_name}</td>
                  <td style={{ padding: "0.8rem" }}>{scorer.team_name}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center", fontWeight: "bold" }}>
                    {scorer.total_goals || scorer.goals}
                  </td>
                  <td style={{ padding: "0.8rem", textAlign: "center", whiteSpace: "nowrap" }}>
                    {isAdmin ? (
                      <>
                        <button
                          onClick={() => openEditModal(scorer, "scorer")}
                          style={{
                            padding: "0.4rem 0.8rem",
                            background: "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.85rem",
                            marginRight: "0.5rem"
                          }}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(scorer, "scorer")}
                          style={{
                            padding: "0.4rem 0.8rem",
                            background: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.85rem"
                          }}
                        >
                          🗑️
                        </button>
                      </>
                    ) : (
                      <span style={{ color: "#999", fontSize: "0.85rem" }}>-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const AssistsTable = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h3 style={{ margin: 0, color: "#333" }}>🅰️ Vua Kiến Tạo</h3>
        {isAdmin && (
          <button
            onClick={() => openAddModal("assist")}
            style={{
              padding: "0.6rem 1rem",
              background: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            ➕ Thêm
          </button>
        )}
      </div>
      <div style={{
        overflowX: "auto",
        background: "white",
        borderRadius: "8px",
        padding: "1rem"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "0.9rem"
        }}>
          <thead>
            <tr style={{ background: "#007bff", color: "white" }}>
              <th style={{ padding: "0.8rem", textAlign: "left" }}>Cầu Thủ</th>
              <th style={{ padding: "0.8rem", textAlign: "left" }}>Đội</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Kiến Tạo</th>
              <th style={{ padding: "0.8rem", textAlign: "center" }}>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {assists.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: "1rem", textAlign: "center", color: "#999" }}>
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              assists.slice(0, 20).map((assist, idx) => (
                <tr key={idx} style={{
                  background: idx % 2 === 0 ? "#f9f9f9" : "white",
                  borderBottom: "1px solid #e0e0e0"
                }}>
                  <td style={{ padding: "0.8rem" }}>{assist.player_name}</td>
                  <td style={{ padding: "0.8rem" }}>{assist.team_name}</td>
                  <td style={{ padding: "0.8rem", textAlign: "center", fontWeight: "bold" }}>
                    {assist.total_assists || assist.assists}
                  </td>
                  <td style={{ padding: "0.8rem", textAlign: "center", whiteSpace: "nowrap" }}>
                    {isAdmin ? (
                      <>
                        <button
                          onClick={() => openEditModal(assist, "assist")}
                          style={{
                            padding: "0.4rem 0.8rem",
                            background: "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.85rem",
                            marginRight: "0.5rem"
                          }}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(assist, "assist")}
                          style={{
                            padding: "0.4rem 0.8rem",
                            background: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "0.85rem"
                          }}
                        >
                          🗑️
                        </button>
                      </>
                    ) : (
                      <span style={{ color: "#999", fontSize: "0.85rem" }}>-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const CardsTable = () => (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ margin: 0, color: "#333" }}>🟨 Thẻ Vàng</h3>
            {isAdmin && (
              <button
                onClick={() => openAddModal("yellow")}
                style={{
                  padding: "0.4rem 0.8rem",
                  background: "#ffc107",
                  color: "black",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "0.85rem"
                }}
              >
                ➕
              </button>
            )}
          </div>
          <div style={{
            overflowX: "auto",
            background: "white",
            borderRadius: "8px",
            padding: "1rem"
          }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.85rem"
            }}>
              <thead>
                <tr style={{ background: "#ffc107", color: "black" }}>
                  <th style={{ padding: "0.6rem", textAlign: "left" }}>Cầu Thủ</th>
                  <th style={{ padding: "0.6rem", textAlign: "center" }}>Thẻ</th>
                  <th style={{ padding: "0.6rem", textAlign: "center" }}>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {yellowCards.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ padding: "0.8rem", textAlign: "center", color: "#999" }}>
                      Không có dữ liệu
                    </td>
                  </tr>
                ) : (
                  yellowCards.slice(0, 15).map((card, idx) => (
                    <tr key={idx} style={{
                      background: idx % 2 === 0 ? "#f9f9f9" : "white",
                      borderBottom: "1px solid #e0e0e0"
                    }}>
                      <td style={{ padding: "0.6rem" }}>{card.player_name}</td>
                      <td style={{ padding: "0.6rem", textAlign: "center", fontWeight: "bold" }}>
                        {card.total_yellow || card.count}
                      </td>
                      <td style={{ padding: "0.6rem", textAlign: "center", whiteSpace: "nowrap" }}>
                        {isAdmin ? (
                          <>
                            <button
                              onClick={() => openEditModal(card, "yellow")}
                              style={{
                                padding: "0.3rem 0.5rem",
                                background: "#007bff",
                                color: "white",
                                border: "none",
                                borderRadius: "3px",
                                cursor: "pointer",
                                fontSize: "0.75rem",
                                marginRight: "0.3rem"
                              }}
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => handleDelete(card, "yellow")}
                              style={{
                                padding: "0.3rem 0.5rem",
                                background: "#dc3545",
                                color: "white",
                                border: "none",
                                borderRadius: "3px",
                                cursor: "pointer",
                                fontSize: "0.75rem"
                              }}
                            >
                              🗑️
                            </button>
                          </>
                        ) : (
                          <span style={{ color: "#999", fontSize: "0.75rem" }}>-</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ margin: 0, color: "#333" }}>🟥 Thẻ Đỏ</h3>
            {isAdmin && (
              <button
                onClick={() => openAddModal("red")}
                style={{
                  padding: "0.4rem 0.8rem",
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "0.85rem"
                }}
              >
                ➕
              </button>
            )}
          </div>
          <div style={{
            overflowX: "auto",
            background: "white",
            borderRadius: "8px",
            padding: "1rem"
          }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.85rem"
            }}>
              <thead>
                <tr style={{ background: "#dc3545", color: "white" }}>
                  <th style={{ padding: "0.6rem", textAlign: "left" }}>Cầu Thủ</th>
                  <th style={{ padding: "0.6rem", textAlign: "center" }}>Thẻ</th>
                  <th style={{ padding: "0.6rem", textAlign: "center" }}>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {redCards.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ padding: "0.8rem", textAlign: "center", color: "#999" }}>
                      Không có dữ liệu
                    </td>
                  </tr>
                ) : (
                  redCards.slice(0, 15).map((card, idx) => (
                    <tr key={idx} style={{
                      background: idx % 2 === 0 ? "#f9f9f9" : "white",
                      borderBottom: "1px solid #e0e0e0"
                    }}>
                      <td style={{ padding: "0.6rem" }}>{card.player_name}</td>
                      <td style={{ padding: "0.6rem", textAlign: "center", fontWeight: "bold" }}>
                        {card.total_red || card.count}
                      </td>
                      <td style={{ padding: "0.6rem", textAlign: "center", whiteSpace: "nowrap" }}>
                        {isAdmin ? (
                          <>
                            <button
                              onClick={() => openEditModal(card, "red")}
                              style={{
                                padding: "0.3rem 0.5rem",
                                background: "#007bff",
                                color: "white",
                                border: "none",
                                borderRadius: "3px",
                                cursor: "pointer",
                                fontSize: "0.75rem",
                                marginRight: "0.3rem"
                              }}
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => handleDelete(card, "red")}
                              style={{
                                padding: "0.3rem 0.5rem",
                                background: "#dc3545",
                                color: "white",
                                border: "none",
                                borderRadius: "3px",
                                cursor: "pointer",
                                fontSize: "0.75rem"
                              }}
                            >
                              🗑️
                            </button>
                          </>
                        ) : (
                          <span style={{ color: "#999", fontSize: "0.75rem" }}>-</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const Modal = () => {
    let title = "";
    if (modalType === "standings") title = editingItem ? "✏️ Chỉnh Sửa Đội" : "➕ Thêm Đội";
    else if (modalType === "scorer") title = editingItem ? "✏️ Chỉnh Sửa Ghi Bàn" : "➕ Thêm Ghi Bàn";
    else if (modalType === "assist") title = editingItem ? "✏️ Chỉnh Sửa Kiến Tạo" : "➕ Thêm Kiến Tạo";
    else if (modalType === "yellow") title = editingItem ? "✏️ Chỉnh Sửa Thẻ Vàng" : "➕ Thêm Thẻ Vàng";
    else if (modalType === "red") title = editingItem ? "✏️ Chỉnh Sửa Thẻ Đỏ" : "➕ Thêm Thẻ Đỏ";

    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}>
        <div style={{
          background: "white",
          borderRadius: "8px",
          padding: "2rem",
          width: "90%",
          maxWidth: "500px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
        }}>
          <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>{title}</h2>

          {modalType === "standings" ? (
            <>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>
                  Tên Đội
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "2px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    backgroundColor: "#ffffff",
                    color: "#333",
                    outline: "none"
                  }}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Trận</label>
                  <input type="number" name="matches" value={formData.matches} onChange={handleInputChange} style={{
                    width: "100%", padding: "0.8rem", border: "2px solid #ddd", borderRadius: "4px", fontSize: "1rem", boxSizing: "border-box", backgroundColor: "#ffffff", color: "#333", outline: "none"
                  }} />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Điểm</label>
                  <input type="number" name="points" value={formData.points} onChange={handleInputChange} style={{
                    width: "100%", padding: "0.8rem", border: "2px solid #ddd", borderRadius: "4px", fontSize: "1rem", boxSizing: "border-box", backgroundColor: "#ffffff", color: "#333", outline: "none"
                  }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Bàn Thắng</label>
                  <input type="number" name="goals" value={formData.goals} onChange={handleInputChange} style={{
                    width: "100%", padding: "0.8rem", border: "2px solid #ddd", borderRadius: "4px", fontSize: "1rem", boxSizing: "border-box", backgroundColor: "#ffffff", color: "#333", outline: "none"
                  }} />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Bàn Thua</label>
                  <input type="number" name="conceded" value={formData.conceded} onChange={handleInputChange} style={{
                    width: "100%", padding: "0.8rem", border: "2px solid #ddd", borderRadius: "4px", fontSize: "1rem", boxSizing: "border-box", backgroundColor: "#ffffff", color: "#333", outline: "none"
                  }} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Tên Cầu Thủ</label>
                <input
                  type="text"
                  name="player_name"
                  value={formData.player_name}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "2px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    backgroundColor: "#ffffff",
                    color: "#333",
                    outline: "none"
                  }}
                />
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Tên Đội</label>
                <input
                  type="text"
                  name="team_name"
                  value={formData.team_name}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "2px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    backgroundColor: "#ffffff",
                    color: "#333",
                    outline: "none"
                  }}
                />
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Loại Sự Kiện</label>
                <select
                  name="event_type"
                  value={formData.event_type}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "2px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    backgroundColor: "#ffffff",
                    color: "#333",
                    outline: "none"
                  }}
                >
                  <option value="goal">⚽ Bàn Thắng</option>
                  <option value="assist">🎯 Kiến Tạo</option>
                  <option value="yellow_card">🟡 Thẻ Vàng</option>
                  <option value="red_card">🔴 Thẻ Đỏ</option>
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>ID Trận</label>
                  <input
                    type="text"
                    name="match_id"
                    value={formData.match_id}
                    onChange={handleInputChange}
                    style={{
                      width: "100%",
                      padding: "0.8rem",
                      border: "2px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "1rem",
                      boxSizing: "border-box",
                      backgroundColor: "#ffffff",
                      color: "#333",
                      outline: "none"
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Phút</label>
                  <input
                    type="number"
                    name="minute"
                    value={formData.minute}
                    onChange={handleInputChange}
                    style={{
                      width: "100%",
                      padding: "0.8rem",
                      border: "2px solid #ddd",
                      borderRadius: "4px",
                      fontSize: "1rem",
                      boxSizing: "border-box",
                      backgroundColor: "#ffffff",
                      color: "#333",
                      outline: "none"
                    }}
                  />
                </div>
              </div>
            </>
          )}

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleSave}
              style={{
                flex: 1,
                padding: "0.8rem",
                background: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "1rem"
              }}
            >
              💾 Lưu
            </button>
            <button
              onClick={() => setShowModal(false)}
              style={{
                flex: 1,
                padding: "0.8rem",
                background: "#ccc",
                color: "#333",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "1rem"
              }}
            >
              ❌ Hủy
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2 style={{ margin: 0, color: "#333" }}>📊 Quản Lý Bảng Xếp Hạng</h2>
        <button
          onClick={fetchRankingsData}
          disabled={refreshing}
          style={{
            padding: "0.6rem 1.2rem",
            background: refreshing ? "#ccc" : "#667eea",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: refreshing ? "not-allowed" : "pointer",
            fontWeight: "bold",
            transition: "all 0.2s"
          }}
        >
          {refreshing ? "⏳ Đang tải..." : "🔄 Tải Lại"}
        </button>
      </div>

      <div style={{
        display: "flex",
        gap: "0.5rem",
        marginBottom: "1.5rem",
        flexWrap: "wrap",
        borderBottom: "2px solid #e0e0e0",
        paddingBottom: "1rem"
      }}>
        <TabButton id="standings" label="Bảng Xếp Hạng" icon="📊" isActive={activeTab === "standings"} />
        <TabButton id="scorers" label="Vua Phá Lưới" icon="⚽" isActive={activeTab === "scorers"} />
        <TabButton id="assists" label="Kiến Tạo" icon="🅰️" isActive={activeTab === "assists"} />
        <TabButton id="cards" label="Thẻ Phạt" icon="🟥" isActive={activeTab === "cards"} />
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem", color: "#999" }}>
          ⏳ Đang tải dữ liệu...
        </div>
      ) : (
        <>
          {activeTab === "standings" && <StandingsTable />}
          {activeTab === "scorers" && <ScorersTable />}
          {activeTab === "assists" && <AssistsTable />}
          {activeTab === "cards" && <CardsTable />}
        </>
      )}

      {showModal && <Modal />}
    </div>
  );
}
