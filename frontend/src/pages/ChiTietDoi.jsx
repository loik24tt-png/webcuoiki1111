import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../App.css"; // Đảm bảo đường dẫn này đúng với cấu trúc thư mục của bạn

// =========================================================================
// ⚽ COMPONENT HIỂN THỊ LOGO: ƯU TIÊN ẢNH PUBLIC -> DỰ PHÒNG BẰNG SVG CAO CẤP
// ĐỒNG BỘ 100% VỚI TRANG DANH SÁCH ĐỘI BÓNG
// =========================================================================
function TeamLogo({ logoPath, type, name, size = "85px" }) {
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
// ⚽ COMPONENT CHÍNH HIỂN THỊ CẤU TRÚC HỒ SƠ CHI TIẾT CỦA ĐỘI BÓNG
// =========================================================================
export default function ChiTietDoi() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teamData, setTeamData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dữ liệu từ API
  useEffect(() => {
    const fetchTeamDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3001/api/teams1/${id}`);
        if (!response.ok) {
          throw new Error("Không tìm thấy đội bóng");
        }
        const data = await response.json();
        setTeamData(data);
      } catch (err) {
        console.error("Lỗi khi fetch chi tiết đội:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTeamDetail();
    }
  }, [id]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '18px' }}>⏳ Đang tải dữ liệu...</div>;
  }

  if (error || !teamData) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '18px', color: 'red' }}>❌ {error || 'Không tìm thấy dữ liệu đội bóng'}</div>;
  }

  const renderTeamDetail = () => {
    if (!teamData) return null;

    return (
      <>
        {/* HEADER CHI TIẾT ĐỘI BÓNG */}
        <div className="teams-header-section" style={styles.headerSection}>
          <div className="teams-header-logo-wrap" style={{ height: "85px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <TeamLogo logoPath={teamData.logo} type={teamData.logo_type} name={teamData.name} size="85px" />
          </div>
          <div className="teams-header-info" style={styles.headerInfo}>
            <span style={{
              ...styles.leagueBadge,
              backgroundColor: teamData.type_label && teamData.type_label.includes('Phường') ? '#eff6ff' : '#fef2f2',
              color: teamData.type_label && teamData.type_label.includes('Phường') ? '#1e40af' : '#991b1b',
            }}>
              {teamData.type_label || 'Đội Bóng'}
            </span>
            <h2 style={styles.teamTitle}>{teamData.name}</h2>
            <p style={styles.teamSub}>Hồ sơ nhân sự cấu trúc câu lạc bộ, danh sách vận động viên đăng ký ({teamData.players?.length || 0} cầu thủ).</p>
          </div>
        </div>

        {/* CHIA KHỐI THÔNG TIN BẰNG GRID */}
        <div className="teams-grid-layout" style={styles.gridLayout}>
          
          {/* Khối 1: Thông số chiến thuật mùa giải */}
          <div className="modern-team-card" style={styles.card}>
            <h3 style={styles.cardTitle}>📊 Thông Số Chiến Thuật</h3>
            <div style={styles.metaRow}><strong>🏃‍♂️ Huấn luyện viên:</strong> <span>{teamData.coach || 'Chưa cập nhật'}</span></div>
            <div style={styles.metaRow}><strong>🏟️ Sân vận động:</strong> <span>{teamData.stadium || 'Chưa cập nhật'}</span></div>
            
            <div className="stats-boxes-container" style={styles.statsContainer}>
              <div className="stat-box matches" style={{...styles.statBox, backgroundColor: '#f1f5f9'}}>
                <span style={styles.statLabel}>Số trận</span>
                <h4 style={styles.statNum}>{teamData.matches}</h4>
              </div>
              <div className="stat-box goals" style={{...styles.statBox, backgroundColor: '#dcfce7'}}>
                <span style={{...styles.statLabel, color: '#15803d'}}>Bàn thắng</span>
                <h4 style={{...styles.statNum, color: '#15803d'}}>{teamData.goals}</h4>
              </div>
              <div className="stat-box conceded" style={{...styles.statBox, backgroundColor: '#fee2e2'}}>
                <span style={{...styles.statLabel, color: '#b91c1c'}}>Bàn thua</span>
                <h4 style={{...styles.statNum, color: '#b91c1c'}}>{teamData.conceded}</h4>
              </div>
            </div>
          </div>

          {/* Khối 2: Danh sách cầu thủ */}
          <div className="modern-team-card" style={{...styles.card, gridColumn: '1 / -1'}}>
            <h3 style={styles.cardTitle}>👥 Danh Sách Đội Hình ({teamData.players?.length || 0} cầu thủ)</h3>
            {teamData.players && teamData.players.length > 0 ? (
              <div style={styles.playerList}>
                {teamData.players.map((player, idx) => (
                  <div key={idx} style={styles.playerItem}>
                    <span style={{fontWeight: 'bold', color: '#1e3a8a'}}>#{player.shirt_number || '??'}</span>
                    <span>{player.name}</span>
                    <span style={{fontSize: '12px', color: '#64748b'}}>{player.role || 'Cầu thủ'}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{color: '#64748b'}}>Chưa có thông tin cầu thủ</p>
            )}
          </div>

          {/* Khối 3: Lịch sử giải thưởng */}
          <div className="modern-team-card" style={{...styles.card, gridColumn: '1 / -1'}}>
            <h3 style={styles.cardTitle}>🏅 Lịch Sử Giải Thưởng</h3>
            {teamData.history && teamData.history.length > 0 ? (
              <div style={styles.historyList}>
                {teamData.history.map((item, idx) => (
                  <div key={idx} style={styles.historyItem}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: item.type === 'gold' ? '#fef3c7' : item.type === 'silver' ? '#e5e7eb' : '#fed7aa',
                      color: item.type === 'gold' ? '#92400e' : item.type === 'silver' ? '#374151' : '#b45309',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {item.type === 'gold' ? '🥇' : item.type === 'silver' ? '🥈' : '🥉'} {item.year}
                    </span>
                    <span>{item.prize}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{color: '#64748b'}}>Chưa có giải thưởng</p>
            )}
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="teams-page-container" style={styles.container}>
      
      {/* NÚT QUAY LẠI TRANG DANH SÁCH */}
      <button onClick={() => navigate(-1)} className="kt-btn-back" style={styles.btnBack}>
        ← Quay Lại Hệ Thống Đội
      </button>

      {renderTeamDetail()}
    </div>
  );
}

// =========================================================================
// HỆ THỐNG TRỰC QUAN INLINE STYLES (ĐỒNG BỘ CSS HOÀN HẢO)
// =========================================================================
const styles = {
  container: { maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem', fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif' },
  btnBack: { padding: '8px 14px', backgroundColor: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem', marginBottom: '20px', transition: 'all 0.2s' },
  headerSection: { display: 'flex', gap: '20px', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '25px', marginBottom: '25px', flexWrap: 'wrap' },
  headerInfo: { display: 'flex', flexDirection: 'column', gap: '6px', flex: '1' },
  leagueBadge: { alignSelf: 'flex-start', padding: '3px 10px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '700' },
  teamTitle: { margin: '4px 0 0 0', fontSize: '1.8rem', color: '#0f172a', fontWeight: '800' },
  teamSub: { margin: 0, color: '#64748b', fontSize: '0.9rem', lineHeight: '1.4' },
  gridLayout: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' },
  card: { border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px', backgroundColor: '#ffffff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)' },
  cardTitle: { margin: '0 0 16px 0', fontSize: '1.1rem', color: '#0f172a', fontWeight: '700', borderBottom: '2px solid #f1f5f9', paddingBottom: '10px' },
  metaRow: { padding: '8px 0', fontSize: '0.9rem', color: '#334155', display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9' },
  statsContainer: { display: 'flex', gap: '12px', marginTop: '16px' },
  statBox: { flex: '1', textAlign: 'center', padding: '12px 6px', borderRadius: '8px' },
  statLabel: { fontSize: '0.75rem', color: '#475569', fontWeight: '600', display: 'block', marginBottom: '4px' },
  statNum: { margin: 0, fontSize: '1.3rem', fontWeight: '800', color: '#1e293b' },
  historyList: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' },
  historyItem: { display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '0.9rem' },
  playerList: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' },
  playerItem: { display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 12px', backgroundColor: '#f8fafc', borderRadius: '8px', fontSize: '0.9rem' },
};