import { useState, useEffect } from "react";

// =========================================================================
// ⚽ COMPONENT HIỂN THỊ LOGO TRỰC TIẾP TỪ DATABASE (TỰ THÊM ẢNH)
// =========================================================================
function TeamLogo({ logoSrc, name, size = "32px" }) {
  const [isError, setIsError] = useState(false);

  // Nếu có đường dẫn ảnh từ Database (ví dụ: /logobarca, /logoreal...) và chưa bị lỗi tải
  if (logoSrc && !isError) {
    // Tự động kiểm tra nếu chuỗi đường dẫn thiếu đuôi định dạng (.jpg, .png...) thì tự bù .jpg
    let finalSrc = logoSrc;
    if (!finalSrc.includes(".")) {
      finalSrc = finalSrc + ".jpg";
    }

    return (
      <img 
        src={finalSrc} 
        alt={name}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          borderRadius: "50%",
          filter: "drop-shadow(0px 2px 4px rgba(15, 23, 42, 0.08))"
        }}
        // Nếu file ảnh trong thư mục public chưa được bạn thêm hoặc sai tên, tự chuyển về khung dự phòng
        onError={() => setIsError(true)}
      />
    );
  }

  // --- PHƯƠNG ÁN DỰ PHÒNG NẾU BẠN CHƯA KỊP THÊM ẢNH LOGO VÀO THƯ MỤC PUBLIC ---
  const firstLetter = name ? name.trim().charAt(0).toUpperCase() : "T";
  
  return (
    <div 
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "#cbd5e1",
        color: "#334155",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "0.85rem",
        fontWeight: "800",
        fontFamily: "sans-serif",
        border: "1px solid #94a3b8"
      }}
    >
      {firstLetter}
    </div>
  );
}

export default function LichThiDauChuyenNghiep() {
  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

  // 1. Danh sách 2 Giải đấu
  const [tournaments] = useState([
    { id: "t1", name: "Giải Bóng Đá Phường Kon Tum Mở Rộng 2026", logo: "🏆" },
    { id: "t2", name: "Giải Bóng Đá Sinh Viên UDCK Kon Tum 2026", logo: "🎓" }
  ]);

  // 2. State cho các trận đấu từ API
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTournament, setSelectedTournament] = useState("all");
  const [activeTab, setActiveTab] = useState("all");

  // 3. Fetch matches từ API
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`${API_BASE_URL}/matches1`);
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Gắn chính xác các trường dữ liệu ảnh từ database (home_logo, away_logo)
        const mappedMatches = data.map(match => ({
          id: match.id,
          tournamentId: match.tournament_id,
          round: match.round_name,
          homeTeam: match.home_team,
          awayTeam: match.away_team,
          homeLogo: match.home_logo, // Đồng bộ cột home_logo trong sql database của bạn
          awayLogo: match.away_logo, // Đồng bộ cột away_logo trong sql database của bạn
          homeScore: match.home_score,
          awayScore: match.away_score,
          datetime: match.match_datetime,
          status: match.status
        }));
        
        setMatches(mappedMatches);
      } catch (err) {
        console.error("Error fetching matches:", err);
        setError(err.message);
        setMatches([]); 
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [API_BASE_URL]);

  // Logic lọc dữ liệu theo giải đấu và tab trạng thái
  const filteredMatches = matches.filter(match => {
    const matchTour = selectedTournament === "all" || match.tournamentId === selectedTournament;
    const matchTab = activeTab === "all" || match.status === activeTab;
    return matchTour && matchTab;
  });

  // Nhóm trận đấu theo vòng đấu
  const groupedMatches = filteredMatches.reduce((groups, match) => {
    const round = match.round;
    if (!groups[round]) groups[round] = [];
    groups[round].push(match);
    return groups;
  }, {});

  const formatTime = (isoString) => {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return "--:--";
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return "Chưa rõ ngày";
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
  };

  const countMatchesByStatus = (status) => {
    return matches.filter(m => {
      const matchTour = selectedTournament === "all" || m.tournamentId === selectedTournament;
      const matchStatus = status === "all" || m.status === status;
      return matchTour && matchStatus;
    }).length;
  };

  return (
    <div style={styles.dashboardContainer}>
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.4; }
          50% { opacity: 1; }
          100% { opacity: 0.4; }
        }
        .live-dot { animation: pulse 1.5s infinite; }
      `}</style>
      
      {/* HEADER */}
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>LỊCH THI ĐẤU & KẾT QUẢ</h1>
        <p style={styles.headerSubtitle}>Hệ thống cập nhật dữ liệu trực tuyến giải đấu bóng đá Kon Tum</p>
        
        {/* BỘ LỌC GIẢI ĐẤU */}
        <div style={styles.tournamentFilterRow}>
          <button 
            style={selectedTournament === "all" ? styles.btnTournamentActive : styles.btnTournament} 
            onClick={() => setSelectedTournament("all")}
          >
            🌐 Tất cả giải đấu
          </button>
          {tournaments.map(t => (
            <button 
              key={t.id} 
              style={selectedTournament === t.id ? styles.btnTournamentActive : styles.btnTournament} 
              onClick={() => setSelectedTournament(t.id)}
            >
              {t.logo} {t.name}
            </button>
          ))}
        </div>
      </header>

      {/* LOADING STATE */}
      {loading && (
        <div style={styles.emptyState}>
          ⏳ Đang tải dữ liệu lịch thi đấu...
        </div>
      )}

      {/* ERROR STATE */}
      {error && (
        <div style={{...styles.emptyState, color: '#991b1b', backgroundColor: '#fee2e2'}}>
          ⚠️ Lỗi tải dữ liệu: {error}
        </div>
      )}

      {/* KHU VỰC CHÍNH */}
      {!loading && !error && (
        <main>
          {/* THANH TAB TRẠNG THÁI */}
          <div style={styles.statusTabRow}>
            <button style={activeTab === "all" ? styles.tabActive : styles.tab} onClick={() => setActiveTab("all")}>
              Tất cả ({countMatchesByStatus("all")})
            </button>
            <button style={activeTab === "LIVE" ? styles.tabLiveActive : styles.tabLive} onClick={() => setActiveTab("LIVE")}>
              ⚡ Trực tiếp ({countMatchesByStatus("LIVE")})
            </button>
            <button style={activeTab === "SCHEDULED" ? styles.tabActive : styles.tab} onClick={() => setActiveTab("SCHEDULED")}>
              Sắp diễn ra ({countMatchesByStatus("SCHEDULED")})
            </button>
            <button style={activeTab === "FINISHED" ? styles.tabActive : styles.tab} onClick={() => setActiveTab("FINISHED")}>
              Đã kết thúc ({countMatchesByStatus("FINISHED")})
            </button>
          </div>

          {/* DANH SÁCH CÁC TRẬN ĐẤU */}
          {Object.keys(groupedMatches).length > 0 ? (
            Object.keys(groupedMatches).map(roundName => (
              <div key={roundName} style={{ marginBottom: '1.5rem' }}>
                <div style={styles.roundHeaderTitle}>🔹 {roundName}</div>
                
                <div style={styles.matchList}>
                  {groupedMatches[roundName].map(match => {
                    const isLive = match.status === "LIVE";
                    const isFinished = match.status === "FINISHED";

                    return (
                      <div 
                        key={match.id} 
                        style={{
                          ...styles.matchCard,
                          borderColor: isLive ? '#2e7d32' : '#e2e8f0',
                          backgroundColor: isLive ? '#f4fbf4' : '#fff',
                          boxShadow: isLive ? '0 2px 8px rgba(46, 125, 50, 0.1)' : '0 1px 2px rgba(0,0,0,0.02)',
                          opacity: isFinished ? 0.8 : 1
                        }}
                      >
                        {/* Cột 1: Giờ / Ngày */}
                        <div style={styles.metaColumn}>
                          <div style={{...styles.matchTime, color: isLive ? '#2e7d32' : '#0f172a'}}>{formatTime(match.datetime)}</div>
                          <div style={styles.matchDate}>{formatDate(match.datetime)}</div>
                          <span style={{...styles.miniTourBadge, color: match.tournamentId === 't1' ? '#1e40af' : '#b91c1c'}}>
                            {match.tournamentId === 't1' ? 'Kon Tum' : 'Sinh viên UDCK'}
                          </span>
                        </div>

                        {/* Cột 2: Đội Nhà */}
                        <div style={styles.teamHomeBlock}>
                          <span style={styles.teamName}>{match.homeTeam}</span>
                          <div style={styles.logoWrapper}>
                            <TeamLogo logoSrc={match.homeLogo} name={match.homeTeam} size="32px" />
                          </div>
                        </div>

                        {/* Cột 3: Tỉ số / VS */}
                        <div style={styles.scoreBlock}>
                          {match.status === "SCHEDULED" ? (
                            <div style={styles.vsBadge}>VS</div>
                          ) : (
                            <div style={{...styles.scoreDisplay, color: isLive ? '#2e7d32' : '#0f172a'}}>
                              <span>{match.homeScore}</span>
                              <span style={{ margin: '0 0.4rem' }}>-</span>
                              <span>{match.awayScore}</span>
                            </div>
                          )}
                          
                          {isLive && (
                            <span style={styles.badgeLive}>
                              <span className="live-dot" style={styles.liveDot}></span> TRỰC TIẾP
                            </span>
                          )}
                          {isFinished && <span style={styles.badgeFinished}>HẾT GIỜ</span>}
                        </div>

                        {/* Cột 4: Đội Khách */}
                        <div style={styles.teamAwayBlock}>
                          <div style={styles.logoWrapper}>
                            <TeamLogo logoSrc={match.awayLogo} name={match.awayTeam} size="32px" />
                          </div>
                          <span style={styles.teamName}>{match.awayTeam}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div style={styles.emptyState}>
               Không có trận đấu nào thỏa mãn bộ lọc hiện tại.
            </div>
          )}
        </main>
      )}
    </div>
  );
}

// HỆ THỐNG GIAO DIỆN STYLES HÀNH CHÍNH
const styles = {
  dashboardContainer: {
    maxWidth: '1120px',
    margin: '2rem auto',
    padding: '0 1.5rem',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    color: '#222',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  headerTitle: {
    fontSize: '1.75rem',
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: '-0.03em',
    margin: '0 0 0.3rem 0'
  },
  headerSubtitle: {
    fontSize: '0.9rem',
    color: '#64748b',
    margin: 0
  },
  tournamentFilterRow: {
    marginTop: '1.2rem',
    display: 'flex',
    gap: '8px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  btnTournament: {
    padding: '0.4rem 0.9rem',
    fontSize: '0.85rem',
    fontWeight: '500',
    borderRadius: '20px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#fff',
    color: '#475569',
    cursor: 'pointer',
  },
  btnTournamentActive: {
    padding: '0.4rem 0.9rem',
    fontSize: '0.85rem',
    fontWeight: '600',
    borderRadius: '20px',
    border: '1px solid #1e40af',
    backgroundColor: '#1e40af',
    color: '#fff',
    cursor: 'pointer',
  },
  statusTabRow: {
    display: 'flex',
    gap: '4px',
    backgroundColor: '#f1f5f9',
    padding: '4px',
    borderRadius: '8px',
    marginBottom: '1.5rem'
  },
  tab: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '500',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#475569',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'center'
  },
  tabActive: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '600',
    border: 'none',
    backgroundColor: '#fff',
    color: '#0f172a',
    borderRadius: '6px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    textAlign: 'center'
  },
  tabLive: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '500',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#b91c1c',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'center'
  },
  tabLiveActive: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '600',
    border: 'none',
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    borderRadius: '6px',
    boxShadow: '0 1px 3px rgba(153,27,27,0.1)',
    textAlign: 'center'
  },
  roundHeaderTitle: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    marginBottom: '0.6rem',
    letterSpacing: '0.05em'
  },
  matchList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  matchCard: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
  },
  metaColumn: {
    width: '95px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    borderRight: '1px solid #e2e8f0',
    paddingRight: '0.5rem'
  },
  matchTime: {
    fontSize: '0.95rem',
    fontWeight: '700',
    lineHeight: '1.1'
  },
  matchDate: {
    fontSize: '0.75rem',
    color: '#64748b',
    marginTop: '2px'
  },
  miniTourBadge: {
    fontSize: '0.65rem',
    fontWeight: '700',
    marginTop: '4px',
    whiteSpace: 'nowrap'
  },
  teamHomeBlock: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '12px',
    paddingRight: '1rem'
  },
  teamAwayBlock: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '12px',
    paddingLeft: '1rem'
  },
  teamName: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#1e293b'
  },
  logoWrapper: {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  scoreBlock: {
    width: '90px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  scoreDisplay: {
    fontSize: '1.4rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    lineHeight: '1'
  },
  vsBadge: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: '#94a3b8',
    backgroundColor: '#f8fafc',
    padding: '2px 8px',
    borderRadius: '4px',
    border: '1px solid #e2e8f0'
  },
  badgeLive: {
    fontSize: '0.65rem',
    fontWeight: '700',
    color: '#2e7d32',
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  liveDot: {
    width: '6px',
    height: '6px',
    backgroundColor: '#2e7d32',
    borderRadius: '50%',
    display: 'inline-block'
  },
  badgeFinished: {
    fontSize: '0.65rem',
    fontWeight: '600',
    color: '#64748b',
    backgroundColor: '#f1f5f9',
    padding: '1px 5px',
    borderRadius: '3px',
    marginTop: '4px'
  },
  emptyState: {
    textAlign: 'center',
    padding: '2.5rem',
    border: '1px dashed #cbd5e1',
    borderRadius: '8px',
    color: '#64748b',
    fontSize: '0.9rem',
    backgroundColor: '#fff'
  }
};