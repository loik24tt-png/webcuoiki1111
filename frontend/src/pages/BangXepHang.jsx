import { useState, useEffect } from "react";

const API_URL = "http://localhost:3001";

// =========================================================================
// ⚽ COMPONENT TỰ ĐỘNG LẤY LOGO TRỰC TIẾP TỪ DATABASE (ẢNH HOẶC SVG DỰ PHÒNG)
// =========================================================================
function PremiumTeamLogo({ teamName, size = "32px" }) {
  const [isError, setIsError] = useState(false);
  
  // Kiểm tra xem dữ liệu từ database truyền vào có phải là đường dẫn ảnh hay không (bắt đầu bằng dấu /)
  const isImagePath = teamName && teamName.startsWith("/");

  if (isImagePath && !isError) {
    // Tự động kiểm tra nếu chuỗi đường dẫn ảnh thiếu đuôi định dạng (.jpg, .png...) thì tự bù .jpg
    let finalSrc = teamName;
    if (!finalSrc.includes(".")) {
      finalSrc = finalSrc + ".jpg";
    }

    return (
      <img 
        src={finalSrc} 
        alt="Team Logo"
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          filter: "drop-shadow(0px 2px 4px rgba(15, 23, 42, 0.08))",
          borderRadius: "50%"
        }}
        // Nếu file ảnh trong thư mục public bị xóa hoặc lỗi đường dẫn, tự động chuyển sang vẽ SVG dự phòng
        onError={() => setIsError(true)}
      />
    );
  }

  // --- PHƯƠNG ÁN DỰ PHÒNG: TỰ ĐỘNG VẼ KHIÊN SVG NẾU DATABASE LƯU CHỮ (coffee, forest, shield...) ---
  const firstChar = teamName ? teamName.trim().charAt(0).toUpperCase() : "T";
  let hash = 0;
  for (let i = 0; i < (teamName || "").length; i++) {
    hash = (teamName || "").charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash % 360);

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0px 3px 5px rgba(0,0,0,0.15))" }}>
      <defs>
        <linearGradient id={`grad-${hue}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={`hsl(${hue}, 75%, 50%)`} />
          <stop offset="100%" stopColor={`hsl(${(hue + 40) % 360}, 85%, 30%)`} />
        </linearGradient>
      </defs>
      <path d="M 50,5 Q 85,5 85,35 Q 85,75 50,95 Q 15,75 15,35 Q 15,5 50,5 Z" fill={`url(#grad-${hue})`} stroke="#ffffff" strokeWidth="4" />
      <circle cx="50" cy="50" r="28" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <text x="50" y="58" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900" fontFamily="sans-serif">
        {firstChar}
      </text>
    </svg>
  );
}

export default function BangXepHang() {
  const [standings, setStandings] = useState([]);
  const [scorersFromAPI, setScorersFromAPI] = useState([]);
  const [assistsFromAPI, setAssistsFromAPI] = useState([]);
  const [yellowCardsFromAPI, setYellowCardsFromAPI] = useState([]);
  const [redCardsFromAPI, setRedCardsFromAPI] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("bxh");

  useEffect(() => {
    fetchMatches();
    const interval = setInterval(fetchMatches, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchMatches = async () => {
    try {
      setRefreshing(true);
      const [standingsRes, scorersRes, assistsRes, yellowRes, redRes] = await Promise.all([
        fetch(`${API_URL}/standings`),
        fetch(`${API_URL}/scorers`),
        fetch(`${API_URL}/assists`),
        fetch(`${API_URL}/yellow-cards`),
        fetch(`${API_URL}/red-cards`)
      ]);

      const standingsData = await standingsRes.json();
      const scorersData = await scorersRes.json();
      const assistsData = await assistsRes.json();
      const yellowData = await yellowRes.json();
      const redData = await redRes.json();

      setStandings(Array.isArray(standingsData) ? standingsData : []);
      setScorersFromAPI(Array.isArray(scorersData) ? scorersData : []);
      setAssistsFromAPI(Array.isArray(assistsData) ? assistsData : []);
      setYellowCardsFromAPI(Array.isArray(yellowData) ? yellowData : []);
      setRedCardsFromAPI(Array.isArray(redData) ? redData : []);
    } catch (err) {
      console.error("Lỗi kết nối API:", err);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const sortedStandings = [...standings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    const gdA = a.goals - a.conceded;
    const gdB = b.goals - b.conceded;
    if (gdB !== gdA) return gdB - gdA;
    return b.goals - a.goals;
  });

  const scorers = scorersFromAPI.map(item => ({
    ...item,
    name: item.player_name,
    avatar: item.player_avatar || "",
    teamLogo: item.logo_type || item.team_logo || item.team_name || "", // Lấy trường logo từ DB trả về
    count: item.total_goals || item.goals || 0
  }));

  const assists = assistsFromAPI.map(item => ({
    ...item,
    name: item.player_name,
    avatar: item.player_avatar || "",
    teamLogo: item.logo_type || item.team_logo || item.team_name || "", // Lấy trường logo từ DB trả về
    count: item.total_assists || item.assists || 0
  }));

  const cardsMap = {};
  yellowCardsFromAPI.forEach(item => {
    const pName = item.player_name;
    if (!cardsMap[pName]) {
      cardsMap[pName] = { 
        name: pName, 
        avatar: item.player_avatar || "",
        team: item.team_name || "Chưa rõ", 
        teamLogo: item.logo_type || item.team_logo || item.team_name || "", // Lấy trường logo từ DB trả về
        yellow: 0, 
        red: 0 
      };
    }
    cardsMap[pName].yellow = item.total_yellow || item.yellow_cards || 0;
  });

  redCardsFromAPI.forEach(item => {
    const pName = item.player_name;
    if (!cardsMap[pName]) {
      cardsMap[pName] = { 
        name: pName, 
        avatar: item.player_avatar || "",
        team: item.team_name || "Chưa rõ", 
        teamLogo: item.logo_type || item.team_logo || item.team_name || "", // Lấy trường logo từ DB trả về
        yellow: 0, 
        red: 0 
      };
    }
    cardsMap[pName].red = item.total_red || item.red_cards || 0;
  });

  const cardsAll = Object.values(cardsMap).sort((a, b) => b.red - a.red || b.yellow - a.yellow);

  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  const renderRankBadge = (index) => {
    if (index === 0) return <span className="rank-badge rank-first">🥇 1</span>;
    if (index === 1) return <span className="rank-badge rank-second">🥈 2</span>;
    if (index === 2) return <span className="rank-badge rank-third">🥉 3</span>;
    return <span className="rank-badge rank-normal">{index + 1}</span>;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <div>Đang kết nối trung tâm dữ liệu giải đấu...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <style>{premiumDashboardCSS}</style>

      {/* THANH TIÊU ĐỀ SYSTEM */}
      <div className="dashboard-header">
        <div className="header-left">
          <h2 className="main-title">📊 TRUNG TÂM THỐNG KÊ GIẢI ĐẤU</h2>
          <p className="sub-title">Dữ liệu trực tuyến cập nhật tự động từ Ban Tổ Chức</p>
        </div>
        
      </div>

      {/* TABS CHUYỂN ĐỔI */}
      <div className="navigation-tabs">
        <button onClick={() => setActiveTab("bxh")} className={`tab-item ${activeTab === "bxh" ? "tab-active" : ""}`}>🏆 Bảng Xếp Hạng</button>
        <button onClick={() => setActiveTab("pha-luoi")} className={`tab-item ${activeTab === "pha-luoi" ? "tab-active" : ""}`}>⚽ Vua Phá Lưới</button>
        <button onClick={() => setActiveTab("kien-tao")} className={`tab-item ${activeTab === "kien-tao" ? "tab-active" : ""}`}>👟 Vua Kiến Tạo</button>
        <button onClick={() => setActiveTab("the-phat")} className={`tab-item ${activeTab === "the-phat" ? "tab-active" : ""}`}>🟨 Thống Kê Thẻ Phạt</button>
      </div>

      {/* NỘI DUNG CHÍNH */}
      <div className="table-card-wrapper">
        {activeTab === "bxh" && (
          <div className="table-responsive">
            <table className="premium-table">
              <thead>
                <tr>
                  <th className="text-center" style={{ width: "80px" }}>Thứ hạng</th>
                  <th className="text-left">Câu Lạc Bộ</th>
                  <th className="text-center">Trận</th>
                  <th className="text-center">Bàn Thắng</th>
                  <th className="text-center">Bàn Thua</th>
                  <th className="text-center">Hiệu Số</th>
                  <th className="text-center highlight-th">Điểm Số</th>
                </tr>
              </thead>
              <tbody>
                {sortedStandings.map((team, i) => {
                  const hs = team.goals - team.conceded;
                  return (
                    <tr key={team.name || team.id} className={i < 3 ? "top-three-row" : ""}>
                      <td className="text-center">{renderRankBadge(i)}</td>
                      <td className="text-left font-semibold text-dark">
                        <div className="flex-align-center">
                          {/* ĐÃ CHỈNH SỬA: Lấy trực tiếp trường logo_type hoặc logo từ DB trả về */}
                          <PremiumTeamLogo teamName={team.logo_type || team.logo || team.name} size="32px" />
                          <span>{team.name}</span>
                        </div>
                      </td>
                      <td className="text-center font-medium">{team.matches}</td>
                      <td className="text-center text-success font-medium">+{team.goals}</td>
                      <td className="text-center text-danger font-medium">-{team.conceded}</td>
                      <td className={`text-center font-bold ${hs > 0 ? "text-success" : hs < 0 ? "text-danger" : "text-muted"}`}>{hs > 0 ? `+${hs}` : hs}</td>
                      <td className="text-center font-bold text-pts">{team.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "pha-luoi" && (
          <div className="table-responsive">
            <table className="premium-table">
              <thead>
                <tr>
                  <th className="text-center" style={{ width: "80px" }}>STT</th>
                  <th className="text-left">Cầu Thủ Xuất Sắc</th>
                  <th className="text-center" style={{ width: "200px" }}>⚽ Số Bàn Thắng</th>
                </tr>
              </thead>
              <tbody>
                {scorers.map((player, i) => (
                  <tr key={player.name + i}>
                    <td className="text-center font-bold text-muted">{i + 1}</td>
                    <td className="text-left font-semibold text-dark">
                      <div className="flex-align-center">
                        <div className="avatar-wrapper">
                          {player.avatar ? <img src={player.avatar} alt="" className="img-avatar-player" onError={handleImageError} /> : <span className="avatar-placeholder">🏃‍♂️</span>}
                          {/* ĐÃ CHỈNH SỬA: Lấy trực tiếp logo của đội từ DB */}
                          <div className="img-mini-badge">
                            <PremiumTeamLogo teamName={player.teamLogo} size="18px" />
                          </div>
                        </div>
                        <span>{player.name}</span>
                      </div>
                    </td>
                    <td className="text-center font-extrabold text-success text-large">{player.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "kien-tao" && (
          <div className="table-responsive">
            <table className="premium-table">
              <thead>
                <tr>
                  <th className="text-center" style={{ width: "80px" }}>STT</th>
                  <th className="text-left">Chân Chuyền Đẳng Cấp</th>
                  <th className="text-center" style={{ width: "200px" }}>👟 Đường Kiến Tạo</th>
                </tr>
              </thead>
              <tbody>
                {assists.map((player, i) => (
                  <tr key={player.name + i}>
                    <td className="text-center font-bold text-muted">{i + 1}</td>
                    <td className="text-left font-semibold text-dark">
                      <div className="flex-align-center">
                        <div className="avatar-wrapper">
                          {player.avatar ? <img src={player.avatar} alt="" className="img-avatar-player" onError={handleImageError} /> : <span className="avatar-placeholder">🏃‍♂️</span>}
                          {/* ĐÃ CHỈNH SỬA: Lấy trực tiếp logo của đội từ DB */}
                          <div className="img-mini-badge">
                            <PremiumTeamLogo teamName={player.teamLogo} size="18px" />
                          </div>
                        </div>
                        <span>{player.name}</span>
                      </div>
                    </td>
                    <td className="text-center font-extrabold text-warning text-large">{player.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "the-phat" && (
          <div className="table-responsive">
            <table className="premium-table">
              <thead>
                <tr>
                  <th className="text-center" style={{ width: "80px" }}>STT</th>
                  <th className="text-left">Cầu Thủ</th>
                  <th className="text-left">Đội Bóng Chủ Quản</th>
                  <th className="text-center" style={{ width: "150px" }}>🟨 Thẻ Vàng</th>
                  <th className="text-center" style={{ width: "150px" }}>🟥 Thẻ Đỏ</th>
                </tr>
              </thead>
              <tbody>
                {cardsAll.map((player, i) => (
                  <tr key={`card-${player.name}-${i}`}>
                    <td className="text-center font-bold text-muted">{i + 1}</td>
                    <td className="text-left font-semibold text-dark">
                      <div className="flex-align-center">
                        {player.avatar ? <img src={player.avatar} alt="" className="img-avatar-player" onError={handleImageError} /> : <span className="avatar-placeholder-small">🏃‍♂️</span>}
                        <span>{player.name}</span>
                      </div>
                    </td>
                    <td className="text-left text-secondary font-medium">
                      <div className="flex-align-center">
                        {/* ĐÃ CHỈNH SỬA: Lấy trực tiếp logo của đội tại cột đội bóng */}
                        <PremiumTeamLogo teamName={player.teamLogo} size="22px" />
                        <span>{player.team}</span>
                      </div>
                    </td>
                    <td className="text-center font-bold text-card-yellow">{player.yellow}</td>
                    <td className="text-center font-bold text-card-red">{player.red}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const premiumDashboardCSS = `
  .dashboard-container { max-width: 1040px; margin: 2.5rem auto; padding: 0 1.25rem; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background-color: #f8fafc; color: #334155; }
  .flex-align-center { display: flex; align-items: center; gap: 12px; }
  .avatar-wrapper { position: relative; width: 42px; height: 42px; }
  .img-avatar-player { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 2px solid #e2e8f0; background-color: #f1f5f9; }
  .avatar-placeholder, .avatar-placeholder-small { display: flex; align-items: center; justify-content: center; border-radius: 50%; background-color: #f1f5f9; border: 2px solid #e2e8f0; }
  .avatar-placeholder { width: 42px; height: 42px; font-size: 1.2rem; }
  .avatar-placeholder-small { width: 32px; height: 32px; font-size: 0.95rem; border-width: 1px; }
  .img-mini-badge { position: absolute; bottom: -2px; right: -2px; width: 18px; height: 18px; background: #ffffff; border-radius: 50%; padding: 1px; box-shadow: 0 2px 4px rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; }
  .loading-container { text-align: center; padding: 80px 20px; font-weight: 600; color: #475569; display: flex; flex-direction: column; align-items: center; gap: 15px; }
  .spinner { width: 40px; height: 40px; border: 4px solid #e2e8f0; border-top: 4px solid #3b82f6; border-radius: 50%; animation: spin 1s linear infinite; }
  @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  .dashboard-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.25rem; background: #ffffff; padding: 1.75rem 2rem; border-radius: 16px; box-shadow: 0 4px 6px rgba(15,23,42,0.03); border: 1px solid #e2e8f0; margin-bottom: 2rem; }
  .main-title { margin: 0 0 4px 0; color: #1e3a8a; font-weight: 800; font-size: 1.5rem; }
  .sub-title { margin: 0; color: #64748b; font-size: 0.925rem; }
  .btn-refresh { display: flex; align-items: center; gap: 8px; padding: 11px 22px; background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: #ffffff; border: none; border-radius: 10px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(37,99,235,0.2); transition: all 0.25s ease; }
  .btn-refresh:hover:not(.btn-disabled) { transform: translateY(-2px); filter: brightness(1.1); }
  .btn-disabled { background: #cbd5e1; color: #94a3b8; cursor: not-allowed; box-shadow: none; }
  .navigation-tabs { display: flex; gap: 8px; margin-bottom: 1.5rem; background: #e2e8f0; padding: 6px; border-radius: 12px; }
  .tab-item { flex: 1; min-width: 140px; padding: 12px 16px; cursor: pointer; border: none; border-radius: 9px; font-weight: 700; background: transparent; color: #475569; text-align: center; }
  .tab-active { background: #ffffff !important; color: #2563eb !important; box-shadow: 0 4px 10px rgba(15,23,42,0.1); }
  .table-card-wrapper { background: #ffffff; border-radius: 16px; box-shadow: 0 10px 25px rgba(15,23,42,0.05); border: 1px solid #e2e8f0; overflow: hidden; }
  .table-responsive { overflow-x: auto; width: 100%; }
  .premium-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
  .premium-table th { background-color: #f8fafc; padding: 16px; font-weight: 700; color: #475569; font-size: 0.85rem; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; }
  .premium-table td { padding: 16px; vertical-align: middle; border-bottom: 1px solid #f1f5f9; }
  .premium-table tbody tr:hover { background-color: #fcfdfe; }
  .top-three-row { background-color: #f8fafc90; }
  .rank-badge { display: inline-flex; align-items: center; justify-content: center; width: 50px; height: 26px; border-radius: 6px; font-size: 0.85rem; font-weight: 800; }
  .rank-first { background-color: #fef9c3; color: #a16207; border: 1px solid #fef08a; }
  .rank-second { background-color: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; }
  .rank-third { background-color: #ffedd5; color: #c2410c; border: 1px solid #fed7aa; }
  .rank-normal { color: #64748b; }
  .text-center { text-align: center; } .text-left { text-align: left; }
  .font-semibold { font-weight: 600; } .font-bold { font-weight: 700; } .font-extrabold { font-weight: 800; }
  .text-dark { color: #0f172a; } .text-secondary { color: #475569; } .text-muted { color: #94a3b8; } .text-large { font-size: 1.2rem; }
  .text-success { color: #16a34a !important; } .text-danger { color: #dc2626 !important; } .text-warning { color: #d97706 !important; }
  .highlight-th { background-color: #eff6ff !important; color: #1d4ed8 !important; }
  .text-pts { color: #2563eb; font-size: 1.1rem; background-color: #eff6ff40; }
  .text-card-yellow { color: #eab308; font-size: 1.15rem; } .text-card-red { color: #dc2626; font-size: 1.15rem; }
  @media (max-width: 768px) { .dashboard-header { flex-direction: column; align-items: flex-start; padding: 1.25rem; } .btn-refresh { width: 100%; justify-content: center; } .navigation-tabs { flex-direction: column; } .tab-item { width: 100%; } .premium-table th, .premium-table td { padding: 12px 8px; font-size: 0.85rem; } }
`;