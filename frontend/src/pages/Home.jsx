import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// =========================================================================
// 1. DỮ LIỆU ĐỒNG BỘ TỪ CÁC PHÂN HỆ GIẢI ĐẤU & TIN TỨC CHÍNH
// =========================================================================

const CURRENT_TOURNAMENTS = [
];

const LIVE_MATCHES = [
  { 
    id: 1, 
    tournament: "Giải Vô Địch Tỉnh - Bảng A", 
    doi1: "Trường Chinh FC", logo1: "🛡️",
    doi2: "Ngô Mây FC", logo2: "⚡",
    score: "1-1", status: "LIVE", time: "Hiệp 2 - 65'",
    pitch: "Sân Duy Tân (Sân 1)" 
  },
  { 
    id: 2, 
    tournament: "Giải HSSV UDCK Mở Rộng", 
    doi1: "Khối ĐH K17", logo1: "🎓",
    doi2: "Khối Cao Đẳng", logo2: "🔥",
    score: "0-0", status: "SCHEDULED", time: "15:30 Hôm nay",
    pitch: "Sân Trường UDCK" 
  }
];

const HIGHLIGHT_NEWS = [
  {
    id: 1,
    title: "⚽ Vòng Bảng Giải Học Sinh - Sinh Viên Mở Rộng: Cơn lốc Sân 7 tạo địa chấn",
    desc: "Những cơn mưa bàn thắng và sự bùng nổ của các tài năng trẻ ngay lượt trận đầu tiên. Khối THPT thiết lập kỷ lục ghi bàn đáng nể...",
    image: "/sinhvien.jpg", 
    link: "/tintuc-c1", 
    category: "Giải Trẻ",
    tag: "TRENDING"
  },
  {
    id: 2,
    title: "🏆 Chung Kết Cúp Các Phường Toàn Thành Phố: Trận Derby nảy lửa ngôi vương",
    desc: "Trận chung kết kinh điển giữa Phường Quyết Thắng và Phường Thống Nhất. Sự cổ vũ cuồng nhiệt của khán giả lấp kín chảo lửa...",
    image: "/phuong.jpg", 
    link: "/tintuc-phuong", 
    category: "Giải Sân 5",
    tag: "HOT"
  }
];

const QUICK_BREAKING_NEWS = [
  { id: 1, time: "5 phút trước", text: "Vua phá lưới giải Phường Quyết Thắng chấn thương, bỏ ngỏ khả năng đá Chung kết." },
  { id: 2, time: "30 phút trước", text: "FC Quang Trung hoàn tất đăng ký bom tấn chuyển nhượng ngoại binh đến từ Pleiku." },
  { id: 3, time: "2 giờ trước", text: "BTC thông báo dời lịch thi đấu chiều Chủ nhật sang 16:00 do thời tiết nắng nóng." }
];

const TOP_3_MINI_RANKING = [
  { rank: 1, name: "Trường Chinh FC", matches: 3, goalDiff: "+5", points: "9" },
  { rank: 2, name: "Đăk Hà FC", matches: 3, goalDiff: "+3", points: "7" },
  { rank: 3, name: "Ngô Mây FC", matches: 3, goalDiff: "+1", points: "6" }
];

const API_URL = "http://localhost:3001";

const sortStandings = (standings) => {
  return [...standings].sort((a, b) => {
    const pointsA = Number(a.points || a.total_points || 0);
    const pointsB = Number(b.points || b.total_points || 0);
    if (pointsB !== pointsA) return pointsB - pointsA;

    const gdA = Number(a.goals || a.goals_for || 0) - Number(a.conceded || a.goals_against || 0);
    const gdB = Number(b.goals || b.goals_for || 0) - Number(b.conceded || b.goals_against || 0);
    if (gdB !== gdA) return gdB - gdA;

    return Number(b.goals || b.goals_for || 0) - Number(a.goals || a.goals_for || 0);
  });
};

const getTop3FromStandings = (standings) => {
  const sorted = sortStandings(standings);
  return sorted.slice(0, 3).map((team, index) => ({
    rank: index + 1,
    name: team.name || team.team_name || "Đội bóng",
    matches: team.matches || team.played || 0,
    goalDiff: `${Number(team.goals || team.goals_for || 0) - Number(team.conceded || team.goals_against || 0) >= 0 ? "+" : ""}${Number(team.goals || team.goals_for || 0) - Number(team.conceded || team.goals_against || 0)}`,
    points: String(team.points || team.total_points || 0)
  }));
};

const HERO_SLIDES = [
  "/messi.jpg",
  "/ronaldo.jpg",
  "/mbappe.jpg"
];

// =========================================================================
// 2. MAIN HOME COMPONENT
// =========================================================================
export default function Home() {
  const [clock, setClock] = useState(new Date().toLocaleString("vi-VN"));
  const [currentSlide, setCurrentSlide] = useState(0);
  const [top3Ranking, setTop3Ranking] = useState(TOP_3_MINI_RANKING);

  useEffect(() => {
    const fetchTop3Ranking = async () => {
      try {
        const response = await fetch(`${API_URL}/standings`);
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setTop3Ranking(getTop3FromStandings(data));
        }
      } catch (error) {
        console.warn("Không thể tải BXH từ API, dùng dữ liệu mặc định.", error);
      }
    };

    fetchTop3Ranking();
    const rankingInterval = setInterval(fetchTop3Ranking, 30000);

    const clockInterval = setInterval(() => {
      setClock(new Date().toLocaleString("vi-VN"));
    }, 1000);

    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % HERO_SLIDES.length);
    }, 4000);

    return () => {
      clearInterval(rankingInterval);
      clearInterval(clockInterval);
      clearInterval(slideInterval);
    };
  }, []);

  return (
    <div className="kt-home-wrapper">
      <style>{homePureCSS}</style>

      {/* SECTION 1: HERO BANNER CHẠY SLIDE ĐỘNG */}
      <header className="kt-home-hero">
        {HERO_SLIDES.map((slideUrl, index) => (
          <div
            key={index}
            className={`kt-hero-slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${slideUrl})` }}
          />
        ))}

        <div className="kt-hero-overlay"></div>
        
        <div className="kt-hero-content">
          <span className="kt-hero-badge">⚡ HỆ THỐNG THÔNG TIN SÂN PHỦI ONLINE</span>
          <h1 className="kt-hero-title">BÓNG ĐÁ PHONG TRÀO KON TUM</h1>
          <p className="kt-hero-subtitle">Cập nhật nhanh nhất lịch thi đấu, kết quả, tin tức và bảng xếp hạng các giải đấu hàng đầu tỉnh nhà.</p>
          
        </div>

        <div className="kt-hero-dots">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              className={`kt-dot-item ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </header>

      {/* SECTION 2: BREAKING NEWS TICKER */}
      <div className="kt-ticker-container">
        <div className="kt-ticker-label">⚡ TIN NÓNG RUNNING:</div>
        <div className="kt-ticker-wrapper">
          <div className="kt-ticker-track">
            {QUICK_BREAKING_NEWS.concat(QUICK_BREAKING_NEWS).map((item, idx) => (
              <span key={`${item.id}-${idx}`} className="kt-ticker-item">
                <small>[{item.time}]</small> {item.text} 
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: CURRENT OPERATING TOURNAMENTS */}
      <section className="kt-home-section" style={{ padding: "0px", border: "none", background: "transparent", boxShadow: "none" }}>
        <div className="kt-tournaments-grid">
          {CURRENT_TOURNAMENTS.map((tour) => (
            <div key={tour.id} className="kt-tournament-card">
              <div className="kt-tour-card-header">
                <span className={`kt-mini-badge ${tour.badge === 'LIVE' ? 'badge-live' : tour.badge === 'HOT' ? 'badge-hot' : 'badge-new'}`}>
                  {tour.badge}
                </span>
                <span className="kt-status-dot"></span>
              </div>
              <div className="kt-tour-info">
                <h4>{tour.name}</h4>
                <p>Quy mô: {tour.teams} đội tuyển tham gia tranh tài</p>
              </div>
              <div className="kt-tour-card-footer">
                <span className="kt-status-text">{tour.status}</span>
                <Link to="/lichthidau" className="kt-tour-link">Chi tiết giải →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="kt-home-grid-layout">
        
        {/* COLUMN LEFT: LIVE DATA & DETAILED NEWS */}
        <main className="kt-home-main-content">
          
          {/* Sub-Section A: Live Match Dashboard */}
          <section className="kt-home-section" style={{ padding: "20px" }}>
            <div className="kt-section-header">
              <h2 className="kt-pure-title">🔴 Trận Đấu Tâm Điểm (Live Dashboard)</h2>
              <div className="kt-title-line"></div>
            </div>
            
            <div className="kt-live-matches-stack">
              {LIVE_MATCHES.map((match) => {
                const isLive = match.status === "LIVE";
                return (
                  <div key={match.id} className={`kt-pure-match-card ${isLive ? 'border-live' : ''}`}>
                    <div className="kt-pmatch-top">
                      <span className="kt-pmatch-tour">⚽ {match.tournament}</span>
                      <span className="kt-pmatch-pitch">📍 {match.pitch}</span>
                    </div>
                    
                    <div className="kt-pmatch-vs-bar">
                      <div className="kt-pmatch-team team-l">
                        <span className="t-name">{match.doi1}</span>
                        <span className="t-icon">{match.logo1}</span>
                      </div>
                      
                      <div className="kt-pmatch-score-block">
                        {isLive ? (
                          <>
                            <span className="score-display bg-live-pulse">{match.score}</span>
                            <small className="live-clock-tag">{match.time}</small>
                          </>
                        ) : (
                          <>
                            <span className="score-display bg-scheduled">VS</span>
                            <small className="scheduled-time-tag">{match.time}</small>
                          </>
                        )}
                      </div>
                      
                      <div className="kt-pmatch-team team-r">
                        <span className="t-icon">{match.logo2}</span>
                        <span className="t-name">{match.doi2}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Sub-Section B: Linked Main News Feature */}
          <section className="kt-home-section" style={{ padding: "20px" }}>
            <div className="kt-section-header flex-header">
              <h2 className="kt-pure-title">📰 Tiêu Điểm Bản Tin Sân Cỏ</h2>
              <Link to="/tintuc" className="kt-view-all-btn">Tất cả bài viết →</Link>
            </div>
            
            <div className="kt-pure-news-grid">
              {HIGHLIGHT_NEWS.map((news) => (
                <article key={news.id} className="kt-news-box-card">
                  <div className="kt-news-thumb">
                    <img src={news.image} alt={news.title} />
                    <span className="kt-news-category-tag">{news.category}</span>
                  </div>
                  <div className="kt-news-info">
                    <span className="kt-news-hot-tag">🔥 {news.tag}</span>
                    <h3>{news.title}</h3>
                    <p>{news.desc}</p>
                    <Link to={news.link} className="readmore-link-btn">Đọc chi tiết bài viết →</Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

        </main>

        {/* COLUMN RIGHT: SIDEBAR METRICS */}
        <aside className="kt-home-sidebar-pure">
          
          {/* Widget 1: Temporary Mini Standings */}
          <div className="kt-pure-widget">
            <h3 className="kt-widget-heading">📊 BXH Top 3 Phủi</h3>
            <div className="bxh-table-mini">
              <div className="bxh-mini-header">
                <span>Đội bóng</span>
                <span style={{ textAlign: "center" }}>Hiệu số</span>
                <span style={{ textAlign: "right" }}>Điểm</span>
              </div>
              <ul className="kt-mini-list">
                {top3Ranking.map((item) => (
                  <li key={item.rank} className="kt-mini-list-item">
                    <div className="team-meta-cell">
                      <span className={`w-rank rank-${item.rank}`}>{item.rank}</span>
                      <span className="w-team-name">{item.name}</span>
                    </div>
                    <span className="w-gd">{item.goalDiff}</span>
                    <span className="w-points">{item.points}đ</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/bangxephang" className="kt-widget-action-btn">
              Xem Bảng Xếp Hạng Chi Tiết ➔
            </Link>
          </div>

          {/* Widget 2: Thống Kê Tổng Quan */}
          <div className="kt-pure-widget widget-dark">
            <h3 className="kt-widget-heading text-gold">⚡ Thống Kê Tổng Quan</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Tổng số CLB Đăng Ký:</span><strong style={{ color: '#fff' }}>20 Đội</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Sân Vận Động Phục Vụ:</span><strong style={{ color: '#fff' }}>4 Hệ thống</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Cầu thủ đăng ký hệ thống:</span><strong style={{ color: '#22c55e' }}>~350 VĐV</strong></div>
            </div>
          </div>

        </aside>
      </div>

      {/* NEW SECTION: NỔI BẬT */}
      <section className="kt-features-section">
        <div className="kt-features-title-block">
          <span className="kt-features-subtitle">NỀN TẢNG SỐ 1 TỈNH NHÀ</span>
          <h2 className="kt-features-main-title">ƯU ĐIỂM VƯỢT TRỘI CỦA BÓNG ĐÁ PHỦI KON TUM</h2>
          <div className="kt-features-line"></div>
        </div>
        
        <div className="kt-features-grid">
          <div className="kt-feature-card">
            <div className="kt-feature-icon">🚀</div>
            <h3>Cập Nhật Siêu Tốc</h3>
            <p>Mọi diễn biến về kết quả, tỷ số, bàn thắng và thẻ phạt từ các sân phủi lớn như Duy Tân, UDCK... đều được đội ngũ liên đoàn cập nhật theo thời gian thực (Live Dashboard).</p>
          </div>

         
          <div className="kt-feature-card">
            <div className="kt-feature-icon">🤝</div>
            <h3>Kết Nối Đam Mê</h3>
            <p>Nơi quy tụ, giao lưu và chia sẻ thông tin chuyển nhượng, lịch thi đấu của hàng trăm câu lạc bộ phong trào lớn nhỏ từ các cơ quan, doanh nghiệp, trường học trên toàn tỉnh Kon Tum.</p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          KHỐI THÔNG TIN LIÊN HỆ ĐƯỢC THÊM MỚI THEO YÊU CẦU
         ========================================================================= */}
      <section className="kt-contact-section">
        <div className="kt-contact-container">
          <div className="kt-contact-info-block">
            <h4>📞 THÔNG TIN LIÊN HỆ BAN TỔ CHỨC</h4>
            <p className="kt-contact-text">Mọi thắc mắc về lịch thi đấu, đăng ký giải đấu hoặc hợp tác truyền thông, xin vui lòng liên hệ:</p>
            <div className="kt-contact-details">
              <div className="kt-contact-item">
                <span className="kt-contact-icon">📱</span>
                <div>
                  <span className="kt-contact-label">Số điện thoại:</span>
                  <a href="tel:0346523699" className="kt-contact-link">0346523699</a>
                </div>
              </div>
              <div className="kt-contact-item">
                <span className="kt-contact-icon">📧</span>
                <div>
                  <span className="kt-contact-label">Email hỗ trợ:</span>
                  <a href="mailto:Loikontum@gmai.com" className="kt-contact-link">Loikontum@gmai.com</a>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* PROFESSIONAL FOOTER BLOCK */}
      <footer className="kt-pure-footer">
        <div className="footer-top-line"></div>
        <p className="footer-title">© 2026 CỔNG THÔNG TIN BÓNG ĐÁ PHONG TRÀO TỈNH KON TUM</p>
        <p className="footer-desc">Hệ thống ghi nhận kết quả tự động - Phát triển nền tảng bóng đá phủi chuyên nghiệp, kết nối đam mê.</p>
      </footer>
    </div>
  );
}

// ==========================================================================
// 3. HỆ THỐNG CSS TOÀN DIỆN CHO TRANG CHỦ CHUẨN CHỈ
// ==========================================================================
const homePureCSS = `
  .kt-home-wrapper { max-width: 1200px; margin: 0 auto; padding: 15px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; color: #0f172a; }
  
  /* HERO ACTION BANNER */
  .kt-home-hero { 
    position: relative; 
    color: #ffffff; 
    padding: 85px 40px; 
    border-radius: 16px; 
    text-align: center; 
    margin-bottom: 30px; 
    overflow: hidden; 
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15); 
    min-height: 400px; 
    display: flex; 
    align-items: center; 
    justify-content: center;
    background-color: #0f172a;
  }
  @media (max-width: 768px) { .kt-home-hero { padding: 60px 30px; min-height: 300px; } }
  
  .kt-hero-slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-repeat: no-repeat;
    background-position: center 22%; 
    background-size: cover;
    opacity: 0;
    visibility: hidden;
    transform: scale(1.06);
    transition: opacity 1.2s ease-in-out, transform 4.5s ease-out, visibility 1.2s;
    z-index: 1;
  }

  .kt-hero-slide.active {
    opacity: 1;
    visibility: visible;
    transform: scale(1);
    z-index: 2;
  }
  
  .kt-hero-overlay { 
    position: absolute; 
    top: 0; left: 0; right: 0; bottom: 0; 
    background: linear-gradient(135deg, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.70) 100%); 
    z-index: 3; 
  }
  
  .kt-hero-content { position: relative; z-index: 4; max-width: 900px; margin: 0 auto; padding: 0 20px; width: 100%; }
  .kt-hero-badge { background: #2563eb; color: #ffffff; padding: 8px 18px; font-size: 0.82rem; font-weight: 700; border-radius: 30px; display: inline-block; letter-spacing: 0.05em; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
  .kt-hero-title { font-size: clamp(2rem, 5vw, 3.2rem); font-weight: 900; margin: 8px 0 16px 0; letter-spacing: -0.01em; text-shadow: 0 2px 10px rgba(0,0,0,0.8); color: #fff; line-height: 1.15; }
  .kt-hero-subtitle { font-size: clamp(1rem, 1.8vw, 1.25rem); color: #f1f5f9; line-height: 1.7; margin-bottom: 20px; font-weight: 500; text-shadow: 0 1px 6px rgba(0,0,0,0.8); }
  .kt-hero-clock { font-size: 0.95rem; color: #fff; background: rgba(15, 23, 42, 0.85); display: inline-block; padding: 8px 18px; border-radius: 8px; margin-bottom: 5px; border: 1px solid rgba(255,255,255,0.25); font-weight: 600; box-shadow: 0 4px 6px rgba(0,0,0,0.3); }

  .kt-hero-dots {
    position: absolute;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 8px;
    z-index: 5;
  }
  .kt-dot-item {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.4);
    border: none;
    cursor: pointer;
    padding: 0;
    transition: all 0.3s ease;
  }
  .kt-dot-item:hover {
    background: rgba(255, 255, 255, 0.8);
  }
  .kt-dot-item.active {
    background: #2563eb;
    width: 24px;
    border-radius: 5px;
  }

  /* TICKER RUNNING NEWS */
  .kt-ticker-container { display: flex; background: #0f172a; color: #fff; border-radius: 8px; overflow: hidden; margin-bottom: 25px; align-items: center; border: 1px solid #1e293b; }
  .kt-ticker-label { background: #ef4444; color: #fff; font-weight: 800; font-size: 0.8rem; padding: 10px 15px; white-space: nowrap; box-shadow: 3px 0 10px rgba(0,0,0,0.2); z-index: 2; }
  .kt-ticker-wrapper { overflow: hidden; width: 100%; display: flex; align-items: center; }
  .kt-ticker-track { display: flex; white-space: nowrap; padding-left: 20px; animation: tickerAnimation 30s linear infinite; }
  .kt-ticker-item { margin-right: 40px; font-size: 0.85rem; color: #e2e8f0; }
  .kt-ticker-item small { color: #f87171; font-weight: 700; margin-right: 5px; }
  @keyframes tickerAnimation { 0% { transform: translate3d(0, 0, 0); } 100% { transform: translate3d(-50%, 0, 0); } }

  /* SECTION MANAGEMENT */
  .kt-home-section { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 25px; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
  .kt-section-header { display: flex; flex-direction: column; margin-bottom: 18px; position: relative; }
  .kt-section-header.flex-header { flex-direction: row; justify-content: space-between; align-items: center; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; }
  .kt-pure-title { font-size: 1.2rem; font-weight: 800; color: #1e293b; margin: 0; text-transform: uppercase; letter-spacing: -0.01em; }
  .kt-title-line { width: 60px; height: 4px; background: #2563eb; margin-top: 6px; border-radius: 2px; }
  .kt-view-all-btn { color: #2563eb; text-decoration: none; font-size: 0.85rem; font-weight: 700; transition: color 0.2s; }
  .kt-view-all-btn:hover { color: #1d4ed8; text-decoration: underline; }

  /* TOURNAMENT GRID CARDS */
  .kt-tournaments-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; margin-bottom: 25px; }
  .kt-tournament-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; transition: all 0.2s ease; }
  .kt-tournament-card:hover { border-color: #cbd5e1; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
  .kt-tour-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
  .kt-mini-badge { font-size: 0.65rem; font-weight: 800; padding: 3px 8px; border-radius: 4px; color: #fff; }
  .badge-hot { background-color: #ef4444; }
  .badge-new { background-color: #10b981; }
  .badge-live { background-color: #ec4899; }
  .kt-status-dot { width: 8px; height: 8px; background-color: #2563eb; border-radius: 50%; }
  .kt-tour-info h4 { margin: 0 0 6px 0; font-size: 0.95rem; font-weight: 700; color: #0f172a; line-height: 1.4; }
  .kt-tour-info p { margin: 0; font-size: 0.8rem; color: #64748b; }
  .kt-tour-card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; padding-top: 10px; border-top: 1px dashed #e2e8f0; }
  .kt-status-text { font-size: 0.75rem; font-weight: 700; color: #475569; background: #e2e8f0; padding: 3px 8px; border-radius: 4px; }
  .kt-tour-link { font-size: 0.8rem; font-weight: 700; color: #2563eb; text-decoration: none; }

  /* 2-COLUMN GRID GRID LAYOUT */
  .kt-home-grid-layout { display: grid; grid-template-columns: 1fr; gap: 20px; }
  @media (min-width: 900px) {
    .kt-home-grid-layout { grid-template-columns: 2.2fr 1fr; }
  }

  /* LIVE MATCH SYSTEM */
  .kt-live-matches-stack { display: flex; flex-direction: column; gap: 14px; }
  .kt-pure-match-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; box-shadow: 0 2px 4px rgba(0,0,0,0.01); }
  .kt-pure-match-card.border-live { border-left: 4px solid #ef4444; background: #fffafb; }
  .kt-pmatch-top { display: flex; justify-content: space-between; font-size: 0.75rem; color: #64748b; margin-bottom: 12px; font-weight: 600; }
  .kt-pmatch-tour { color: #1e3a8a; font-weight: 700; }
  .kt-pmatch-vs-bar { display: flex; align-items: center; justify-content: space-between; }
  .kt-pmatch-team { display: flex; align-items: center; gap: 10px; width: 38%; }
  .kt-pmatch-team.team-l { justify-content: flex-end; text-align: right; }
  .kt-pmatch-team.team-r { justify-content: flex-start; text-align: left; }
  .t-name { font-size: 0.9rem; font-weight: 700; color: #1e293b; }
  .t-icon { font-size: 1.3rem; }
  
  .kt-pmatch-score-block { display: flex; flex-direction: column; align-items: center; width: 24%; }
  .score-display { font-size: 1.3rem; font-weight: 800; padding: 4px 14px; border-radius: 6px; letter-spacing: 2px; text-align: center; min-width: 60px; }
  .bg-live-pulse { background: #fee2e2; color: #ef4444; border: 1px solid #fca5a5; animation: livePulse 1.5s infinite; }
  .bg-scheduled { background: #f1f5f9; color: #64748b; border: 1px solid #e2e8f0; font-size: 0.8rem; letter-spacing: 0; padding: 6px 12px; }
  .live-clock-tag { font-size: 0.65rem; color: #ef4444; font-weight: 700; margin-top: 4px; text-transform: uppercase; }
  .scheduled-time-tag { font-size: 0.65rem; color: #64748b; font-weight: 700; margin-top: 4px; }
  @keyframes livePulse { 0% { opacity: 0.8; } 50% { opacity: 1; } 100% { opacity: 0.8; } }

  /* FEATURED NEWS ARTICLES */
  .kt-pure-news-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; margin-top: 12px; }
  .kt-news-box-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; transition: all 0.2s ease; }
  .kt-news-box-card:hover { transform: translateY(-3px); box-shadow: 0 6px 16px rgba(0,0,0,0.06); border-color: #cbd5e1; }
  .kt-news-thumb { position: relative; height: 160px; background: #e2e8f0; }
  .kt-news-thumb img { width: 100%; height: 100%; object-fit: cover; }
  .kt-news-category-tag { position: absolute; top: 10px; left: 10px; background: rgba(15, 23, 42, 0.75); color: #fff; font-size: 0.65rem; font-weight: 700; padding: 3px 8px; border-radius: 4px; text-transform: uppercase; backdrop-filter: blur(2px); }
  .kt-news-info { padding: 12px; display: flex; flex-direction: column; flex-grow: 1; }
  .kt-news-hot-tag { font-size: 0.65rem; color: #ef4444; font-weight: 800; margin-bottom: 4px; display: inline-block; }
  .kt-news-info h3 { margin: 0 0 6px 0; font-size: 0.88rem; font-weight: 700; line-height: 1.4; color: #0f172a; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .kt-news-info p { margin: 0 0 12px 0; font-size: 0.78rem; color: #64748b; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .readmore-link-btn { color: #2563eb; text-decoration: none; font-size: 0.78rem; font-weight: 700; margin-top: auto; }
  .readmore-link-btn:hover { color: #1d4ed8; text-decoration: underline; }

  /* SIDEBAR METRICS & WIDGETS */
  .kt-home-sidebar-pure { display: flex; flex-direction: column; gap: 20px; }
  .kt-pure-widget { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.01); }
  .kt-pure-widget.widget-dark { background: #0f172a; border-color: #1e293b; color: #e2e8f0; }
  .kt-widget-heading { font-size: 0.85rem; font-weight: 800; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #f1f5f9; text-transform: uppercase; letter-spacing: 0.02em; color: #1e293b; }
  .kt-pure-widget.widget-dark .kt-widget-heading { border-bottom-color: #1e293b; }
  .text-gold { color: #eab308 !important; }
  
  .bxh-table-mini { display: flex; flex-direction: column; }
  .bxh-mini-header { display: grid; grid-template-columns: 2fr 1fr 1fr; font-size: 0.7rem; font-weight: 700; color: #64748b; text-transform: uppercase; padding-bottom: 6px; border-bottom: 1px solid #f1f5f9; }
  .kt-mini-list { list-style: none; padding: 0; margin: 0 0 12px 0; }
  .kt-mini-list-item { display: grid; grid-template-columns: 2fr 1fr 1fr; align-items: center; padding: 8px 0; font-size: 0.82rem; border-bottom: 1px solid #f1f5f9; }
  .team-meta-cell { display: flex; align-items: center; gap: 8px; }
  .w-rank { width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; font-size: 0.65rem; font-weight: 800; color: #fff; background: #64748b; }
  .w-rank.rank-1 { background: #eab308; }
  .w-rank.rank-2 { background: #cbd5e1; color: #475569; }
  .w-rank.rank-3 { background: #b45309; }
  .w-team-name { font-weight: 700; color: #334155; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .w-gd { text-align: center; font-weight: 600; color: #64748b; }
  .w-points { text-align: right; font-weight: 800; color: #0f172a; }
  
  .kt-widget-action-btn { display: block; text-align: center; background: #f1f5f9; color: #334155; text-decoration: none; padding: 8px; border-radius: 6px; font-size: 0.8rem; font-weight: 700; transition: background 0.2s; }
  .kt-widget-action-btn:hover { background: #e2e8f0; color: #0f172a; }

  /* SECTION FEATURES CHUYÊN NGHIỆP */
  .kt-features-section { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 30px 20px; margin-top: 30px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02); margin-bottom: 30px; }
  .kt-features-title-block { text-align: center; margin-bottom: 30px; }
  .kt-features-subtitle { font-size: 0.75rem; font-weight: 800; color: #2563eb; letter-spacing: 0.1em; display: block; margin-bottom: 6px; }
  .kt-features-main-title { font-size: 1.35rem; font-weight: 850; color: #0f172a; margin: 0; letter-spacing: -0.02em; text-transform: uppercase; }
  .kt-features-line { width: 50px; height: 4px; background: #eab308; margin: 10px auto 0 auto; border-radius: 2px; }
  .kt-features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
  .kt-feature-card { background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 12px; padding: 24px; text-align: center; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); position: relative; overflow: hidden; }
  .kt-feature-card:hover { transform: translateY(-5px); background: #ffffff; border-color: #3b82f6; box-shadow: 0 10px 25px rgba(37, 99, 235, 0.08); }
  .kt-feature-icon { font-size: 2.2rem; margin-bottom: 12px; display: inline-block; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.05)); }
  .kt-feature-card h3 { font-size: 1.05rem; font-weight: 800; color: #1e293b; margin: 0 0 10px 0; }
  .kt-feature-card p { font-size: 0.85rem; color: #64748b; line-height: 1.6; margin: 0; }

  /* KHỐI LIÊN HỆ ĐƯỢC THÊM MỚI (CONTACT STYLE) */
  .kt-contact-section { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 25px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02); }
  .kt-contact-container { display: grid; grid-template-columns: 1fr; gap: 20px; }
  @media (min-width: 768px) {
    .kt-contact-container { grid-template-columns: 1.5fr 1fr; }
  }
  .kt-contact-info-block h4 { margin: 0 0 10px 0; font-size: 1.05rem; font-weight: 800; color: #0f172a; letter-spacing: 0.02em; }
  .kt-contact-text { font-size: 0.85rem; color: #64748b; margin: 0 0 20px 0; line-height: 1.5; }
  .kt-contact-details { display: flex; flex-direction: column; gap: 14px; }
  .kt-contact-item { display: flex; align-items: center; gap: 12px; }
  .kt-contact-icon { font-size: 1.6rem; background: #f1f5f9; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }
  .kt-contact-label { font-size: 0.8rem; font-weight: 600; color: #64748b; display: block; margin-bottom: 2px; }
  .kt-contact-link { font-size: 1rem; font-weight: 700; color: #2563eb; text-decoration: none; transition: color 0.2s; }
  .kt-contact-link:hover { color: #1d4ed8; text-decoration: underline; }
  
  .kt-contact-note-block { background: #0f172a; color: #ffffff; padding: 20px; border-radius: 12px; display: flex; align-items: center; justify-content: center; text-align: center; border-left: 4px solid #eab308; }
  .kt-mini-quote { font-size: 0.85rem; font-style: italic; line-height: 1.6; color: #cbd5e1; }

  /* FOOTER */
  .kt-pure-footer { margin-top: 30px; padding: 20px 0; text-align: center; }
  .footer-top-line { width: 100%; height: 1px; background: #e2e8f0; margin-bottom: 15px; }
  .footer-title { font-size: 0.8rem; font-weight: 800; color: #475569; margin: 0 0 4px 0; letter-spacing: 0.02em; }
  .footer-desc { font-size: 0.72rem; color: #94a3b8; margin: 0; }
`;