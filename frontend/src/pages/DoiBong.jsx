import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// =========================================================================
// ⚽ COMPONENT HIỂN THỊ LOGO: ƯU TIÊN ẢNH PUBLIC -> DỰ PHÒNG BẰNG SVG CAO CẤP
// =========================================================================
function TeamLogo({ logoPath, type, name, size = "70px" }) {
  // Nếu đội bóng có khai báo đường dẫn ảnh trong thư mục public, hiển thị thẻ img
  if (logoPath) {
    return (
      <img 
        src={logoPath} 
        alt={` ${name}`}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          filter: "drop-shadow(0px 6px 8px rgba(0,0,0,0.12))",
          borderRadius: "50%" // Tạo khung viền tròn cho logo thêm chuyên nghiệp
        }}
        // Dự phòng trường hợp đường dẫn ảnh bị sai hoặc file lỗi, tự chuyển về SVG mặc định
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextSibling ? e.target.nextSibling.style.display = 'block' : null;
        }}
      />
    );
  }

  // --- PHƯƠNG ÁN DỰ PHÒNG: LOGO ĐỒ HỌA VẼ BẰNG SVG NẾU CHƯA CÓ FILE ẢNH VÀO PUBLIC ---
  const themeColors = {
    academy: { primary: "#1e3a8a", secondary: "#3b82f6", text: "#ffffff" },
    modern: { primary: "#0f172a", secondary: "#64748b", text: "#ffffff" },
    warrior: { primary: "#991b1b", secondary: "#ef4444", text: "#ffffff" },
    royal: { primary: "#1e1b4b", secondary: "#eab308", text: "#facc15" },
    shield: { primary: "#854d0e", secondary: "#eab308", text: "#ffffff" },
    star: { primary: "#065f46", secondary: "#10b981", text: "#facc15" },
    coffee: { primary: "#451a03", secondary: "#78350f", text: "#ffffff" },
    forest: { primary: "#064e3b", secondary: "#059669", text: "#ffffff" },
    global: { primary: "#111827", secondary: "#06b6d4", text: "#ffffff" },
    steel: { primary: "#374151", secondary: "#9ca3af", text: "#ffffff" },
    wave: { primary: "#0369a1", secondary: "#0ea5e9", text: "#ffffff" },
    mountain: { primary: "#047857", secondary: "#34d399", text: "#facc15" },
  };

  const colors = themeColors[type] || themeColors.modern;
  const abbreviation = name ? name.split(" ")[0].substring(0, 3).toUpperCase() : "FC";

  return (
    <svg
      viewBox="0 0 100 100"
      className="team-svg-badge"
      style={{
        width: size,
        height: size,
        filter: "drop-shadow(0px 6px 8px rgba(0,0,0,0.12))",
      }}
    >
      <circle cx="50" cy="50" r="48" fill="none" stroke={colors.secondary} strokeWidth="1" opacity="0.5"/>
      {type === "shield" || type === "steel" || type === "warrior" ? (
        <path d="M20,20 C20,20 50,10 50,10 C50,10 80,20 80,20 C80,55 70,80 50,92 C30,80 20,55 20,20 Z" fill={colors.primary} stroke={colors.secondary} strokeWidth="3" />
      ) : type === "royal" || type === "academy" || type === "mountain" ? (
        <circle cx="50" cy="50" r="42" fill={colors.primary} stroke={colors.secondary} strokeWidth="3" />
      ) : (
        <polygon points="50,8 85,25 85,70 50,92 15,70 15,25" fill={colors.primary} stroke={colors.secondary} strokeWidth="3" />
      )}
      {type === "academy" && <path d="M35,40 L50,25 L65,40 L50,55 Z M50,55 L50,80" stroke={colors.secondary} strokeWidth="2" fill="none" />}
      {type === "modern" && <circle cx="50" cy="50" r="20" fill="none" stroke={colors.secondary} strokeWidth="4" strokeDasharray="5,3" />}
      {type === "warrior" && <path d="M50,25 L58,45 L78,45 L62,58 L68,78 L50,65 L32,78 L38,58 L22,45 L42,45 Z" fill={colors.secondary} />}
      {type === "royal" && (
        <>
          <line x1="38" y1="18" x2="38" y2="82" stroke={colors.secondary} strokeWidth="4" />
          <line x1="50" y1="12" x2="50" y2="88" stroke={colors.secondary} strokeWidth="4" />
          <line x1="62" y1="18" x2="62" y2="82" stroke={colors.secondary} strokeWidth="4" />
        </>
      )}
      {type === "shield" && <path d="M50,25 L50,75 M30,45 L70,45" stroke={colors.secondary} strokeWidth="5" strokeLinecap="round" />}
      {type === "star" && <path d="M50,20 L59,38 L79,41 L65,55 L68,75 L50,66 L32,75 L35,55 L21,41 L41,38 Z" fill={colors.text} />}
      {type === "coffee" && <path d="M35,45 C35,35 65,35 65,45 C65,65 50,75 50,75 C50,75 35,65 35,45 Z" fill="none" stroke={colors.secondary} strokeWidth="3" />}
      {type === "forest" && <path d="M50,22 L75,68 L60,68 L70,82 L30,82 L40,68 L25,68 Z" fill={colors.secondary} />}
      {type === "global" && <circle cx="50" cy="50" r="22" fill="none" stroke={colors.secondary} strokeWidth="2" />}
      {type === "steel" && <path d="M32,35 L50,22 L68,35 L62,70 L50,82 L38,70 Z" fill={colors.secondary} opacity="0.7" />}
      {type === "wave" && <path d="M25,45 Q37.5,35 50,45 T75,45 M25,58 Q37.5,48 50,58 T75,58" fill="none" stroke={colors.secondary} strokeWidth="3" strokeLinecap="round" />}
      {type === "mountain" && <path d="M25,75 L50,30 L75,75 Z M40,75 L50,50 L60,75 Z" fill={colors.secondary} opacity="0.8" />}
      <circle cx="50" cy="50" r="8" fill="#ffffff" stroke="#000000" strokeWidth="1" />
      <circle cx="50" cy="50" r="4" fill="#000000" />
      <text x="50" y="84" textAnchor="middle" fill={colors.text} fontSize="9" fontWeight="bold" fontFamily="sans-serif">
        {abbreviation}
      </text>
    </svg>
  );
}

// =========================================================================
// ⚽ COMPONENT CHÍNH QUẢN LÝ DANH SÁCH ĐỘI BÓNG
// =========================================================================
export default function DoiBong() {
  const [search, setSearch] = useState("");
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch dữ liệu từ API
  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3001/api/teams1");
      const data = await response.json();
      setTeams(data);
    } catch (error) {
      console.error("Lỗi khi fetch dữ liệu đội bóng:", error);
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === "teams_updated") {
        fetchTeams();
      }
    };

    const handleCustomEvent = () => {
      fetchTeams();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("teamsUpdated", handleCustomEvent);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("teamsUpdated", handleCustomEvent);
    };
  }, []);

  const filteredTeams = teams.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const phuongTeams = filteredTeams.filter(t => t.tournament_type === "phuong");
  const sinhVienTeams = filteredTeams.filter(t => t.tournament_type === "sinhvien" || t.tournament_type === "truong");

  const renderTeamGrid = (teamList) => (
    <div className="teams-grid-layout">
      {teamList.map((t) => (
        <Link key={t.id} to={`/doibong/${t.id}`} className="team-card-link">
          <div className="modern-team-card">
            <div className="logo-container">
              {/* Truyền dữ liệu logo đường dẫn vào component */}
              <TeamLogo logoPath={t.logo} type={t.logo_type} name={t.name} />
            </div>
            <h3 className="team-title">{t.name}</h3>
            
            <div className="mini-stats-row">
              <div className="stat-box">
                <span className="stat-label">Trận</span>
                <span className="stat-val-match">{t.matches}</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-box">
                <span className="stat-label">Điểm</span>
                <span className="stat-val-pts">{t.points}</span>
              </div>
            </div>

            <div className="form-wrapper">
              <span className="form-title">Phong độ</span>
              <span className={`form-badge ${
                t.form.startsWith('W') ? 'badge-win' : t.form.startsWith('D') ? 'badge-draw' : 'badge-loss'
              }`}>
                {t.form}
              </span>
            </div>
            
            <div className="view-detail-action">
              <span>Xem chi tiết đội bóng</span>
              <span className="arrow-icon">→</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <div className="teams-page-container">
      {/* NHÚNG BỘ STYLE CHUYÊN NGHIỆP */}
      <style>{premiumSportsCSS}</style>

      {/* THANH ĐẦU TRANG & TÌM KIẾM */}
      <div className="teams-header-section">
        <div className="title-box">
          <h2>⚽ HỆ THỐNG ĐỘI BÓNG KON TUM 2026</h2>
          <p>Chọn câu lạc bộ để xem danh sách đội hình đăng ký, ban huấn luyện và lịch sử phòng truyền thống.</p>
        </div>
        <div className="search-wrapper">
          <div className="search-input-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="premium-search-input"
              placeholder="Tìm kiếm tên đội bóng nhanh..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* KHỐI BẢNG ĐẤU 1 */}
      <div className="tournament-section-block">
        <div className="section-header border-phuong">
          <span className="header-icon">🏆</span> 
          GIẢI BÓNG ĐÁ PHƯỜNG KON TUM MỞ RỘNG 
          <span className="team-count-badge count-phuong">{phuongTeams.length}/8 Đội</span>
        </div>
        {phuongTeams.length > 0 ? renderTeamGrid(phuongTeams) : <div className="no-data-alert">Không tìm thấy đội bóng khối Phường nào!</div>}
      </div>

      {/* KHỐI BẢNG ĐẤU 2 */}
      <div className="tournament-section-block">
        <div className="section-header border-sinhvien">
          <span className="header-icon">🎓</span> 
          GIẢI BÓNG ĐÁ SINH VIÊN UDCK KON TUM 
          <span className="team-count-badge count-sinhvien">{sinhVienTeams.length}/8 Đội</span>
        </div>
        {sinhVienTeams.length > 0 ? renderTeamGrid(sinhVienTeams) : <div className="no-data-alert">Không tìm thấy đội bóng khối Sinh viên nào!</div>}
      </div>
    </div>
  );
}

// =========================================================================
// 🎨 BỘ CSS ĐỒ HỌA THỂ THAO CAO CẤP (PREMIUM SPORTS STYLE)
// =========================================================================
const premiumSportsCSS = `
  .teams-page-container { max-width: 1140px; margin: 2.5rem auto; padding: 0 1.25rem; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background-color: #f8fafc; }
  .teams-header-section { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem; background: #ffffff; padding: 1.75rem; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.03); border: 1px solid #e2e8f0; margin-bottom: 2.5rem; }
  .teams-header-section h2 { margin: 0 0 6px 0; color: #0f172a; font-weight: 800; font-size: 1.5rem; letter-spacing: -0.02em; }
  .teams-header-section p { margin: 0; color: #64748b; font-size: 0.925rem; line-height: 1.5; }
  .search-input-container { position: relative; width: 320px; }
  .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 0.95rem; opacity: 0.7; pointer-events: none; }
  .premium-search-input { width: 100%; padding: 11px 16px 11px 40px; border-radius: 10px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #0f172a; font-size: 0.9rem; font-weight: 500; outline: none; transition: all 0.2s ease; box-sizing: border-box; }
  .premium-search-input:focus { background-color: #ffffff; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12); }
  .tournament-section-block { margin-bottom: 3rem; }
  .section-header { display: flex; align-items: center; padding: 14px 20px; font-weight: 800; border-radius: 12px; margin-bottom: 1.5rem; font-size: 1rem; letter-spacing: 0.02em; }
  .header-icon { margin-right: 10px; font-size: 1.2rem; }
  .border-phuong { background-color: #eff6ff; color: #1e40af; border-left: 6px solid #2563eb; }
  .border-sinhvien { background-color: #fff5f5; color: #991b1b; border-left: 6px solid #dc2626; }
  .team-count-badge { margin-left: auto; font-size: 0.8rem; padding: 4px 10px; border-radius: 20px; font-weight: 700; }
  .count-phuong { background-color: #dbeafe; color: #1e40af; }
  .count-sinhvien { background-color: #fee2e2; color: #991b1b; }
  .teams-grid-layout { display: grid; grid-template-columns: repeat(auto-fill, minmax(245px, 1fr)); gap: 1.5rem; }
  .team-card-link { text-decoration: none; color: inherit; display: block; }
  .modern-team-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 1.75rem 1.25rem; text-align: center; transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); position: relative; overflow: hidden; }
  .modern-team-card:hover { transform: translateY(-5px); border-color: #cbd5e1; box-shadow: 0 12px 20px -3px rgba(15, 23, 42, 0.08); }
  .logo-container { display: flex; justify-content: center; margin-bottom: 1rem; transition: transform 0.25s ease; height: 70px; align-items: center; }
  .modern-team-card:hover .logo-container { transform: scale(1.06); }
  .team-title { margin: 0 0 14px 0; font-size: 1.15rem; color: #0f172a; font-weight: 700; line-height: 1.3; }
  .mini-stats-row { display: flex; justify-content: center; align-items: center; background: #f8fafc; border-radius: 10px; padding: 8px 0; margin-bottom: 1rem; border: 1px solid #f1f5f9; }
  .stat-box { flex: 1; display: flex; flex-direction: column; align-items: center; }
  .stat-label { font-size: 0.725rem; color: #94a3b8; text-transform: uppercase; font-weight: 600; margin-bottom: 2px; }
  .stat-val-match { font-size: 0.95rem; font-weight: 700; color: #334155; }
  .stat-val-pts { font-size: 1rem; font-weight: 800; color: #2563eb; }
  .stat-divider { width: 1px; height: 24px; background-color: #e2e8f0; }
  .form-wrapper { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 1.25rem; }
  .form-title { font-size: 0.775rem; color: #64748b; font-weight: 500; }
  .form-badge { padding: 3px 9px; border-radius: 6px; font-size: 0.75rem; font-weight: 700; }
  .badge-win { background-color: #dcfce7; color: #166534; }
  .badge-draw { background-color: #fef9c3; color: #854d0e; }
  .badge-loss { background-color: #fee2e2; color: #991b1b; }
  .view-detail-action { display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 0.775rem; color: #64748b; font-weight: 600; border-top: 1px solid #f1f5f9; padding-top: 10px; margin-top: 12px; }
  .modern-team-card:hover .view-detail-action { color: #2563eb; }
  .no-data-alert { padding: 40px; text-align: center; color: #94a3b8; border: 2px dashed #e2e8f0; border-radius: 16px; background: #ffffff; font-size: 0.9rem; }
  @media (max-width: 768px) {
    .teams-header-section { flex-direction: column; align-items: flex-start; padding: 1.25rem; }
    .search-input-container { width: 100%; }
    .teams-grid-layout { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
  }
`;