// ========================= TinTucTruong.jsx =========================
import { Link } from "react-router-dom";

export default function TinTucTruong() {
  // Danh sách 12 đội bóng phong trào tham gia giải sân 5 Kon Tum
  const teams = [
    "Trường Chinh FC", "Đăk Hà FC", "Ngô Mây FC", "Quang Trung FC", 
    "Duy Tân FC", "Phường Thống Nhất", "Phường Quyết Thắng", "UDCK FC",
    "Kon Rẫy FC", "Sa Thầy FC", "Ngọc Hồi FC", "Đăk Tô FC"
  ];

  return (
    <div className="c1-page">
      {/* TÍCH HỢP CSS TRỰC TIẾP VÀO FILE */}
      <style>{tintucTruongCSS}</style>

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="live-tag">🏆 ĐÃ TÌM RA NHÀ VÔ ĐỊCH: MÙA GIẢI 2026</span>
          <h1>Giải Bóng Đá Sân 5 Kon Tum: Trường Chinh FC Xuất Sắc Lên Ngôi Vương</h1>
          <p>Vượt qua 11 anh tài sừng sỏ của bóng đá phong trào tỉnh nhà, Trường Chinh FC đã chính thức nâng cao chiếc cúp vô địch danh giá sau trận chung kết nghẹt thở.</p>
          <div className="hero-info">
            <span>⚽ 12 Đội bóng phong trào tham dự</span>
            <span>🕒 Cập nhật: {new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* CONTENT CONTAINER */}
      <div className="article-container">
        <div className="main-content">
          {/* PHẦN DANH SÁCH 12 ĐỘI */}
          <section className="teams-grid-section">
            <h2>🏆 12 Anh tài tham gia tranh tài</h2>
            <div className="teams-grid-layout">
              {teams.map((team, index) => {
                const isChampion = team === "Trường Chinh FC";
                return (
                  <div 
                    key={index} 
                    className={`team-card ${isChampion ? 'champion-highlight' : ''}`}
                  >
                    {isChampion ? `👑 ${team}` : team}
                  </div>
                );
              })}
            </div>
          </section>

          <h2>⚡ Diễn biến trận chung kết nảy lửa</h2>
          <p>Trận chung kết Giải bóng đá sân 5 tỉnh Kon Tum đã diễn ra cực kỳ kịch tính giữa Trường Chinh FC và Đăk Hà FC. Dù bị đối thủ dẫn trước từ khá sớm trong hiệp một, nhà tân vô địch Trường Chinh FC đã chứng minh bản lĩnh của một ông lớn giới phủi.</p>
          <p>Với sự tỏa sáng của các ngôi sao và chiến thuật hợp lý, họ đã có màn lội ngược dòng hủy diệt với tỷ số 4-2 trong hiệp hai, chính thức đưa chiếc cúp vàng danh giá về phòng truyền thống của câu lạc bộ.</p>
          
          <div className="quote-box">
            “Kỹ thuật cá nhân, chiến thuật pressing tầm cao và tinh thần chiến đấu quả cảm của Trường Chinh FC năm nay thực sự vượt xa kỳ vọng và hoàn toàn xứng đáng với ngôi vương.” — Trưởng Ban Tổ Chức giải đấu phủi Kon Tum
          </div>
        </div>

        {/* SIDEBAR - CẬP NHẬT TRỰC TIẾP */}
        <div className="sidebar">
          <h3>🕒 Bản tin nhanh Chung Kết</h3>
          <div className="side-news">
            <p><strong>Bế mạc:</strong> Trường Chinh FC chính thức nâng cúp, nhận phần thưởng 20 triệu đồng cùng tấm huy chương vàng danh giá.</p>
          </div>
          <div className="side-news">
            <p><strong>Cá nhân:</strong> Tiền đạo số 10 của Trường Chinh FC đoạt danh hiệu Vua phá lưới giải đấu với tổng cộng 8 bàn thắng.</p>
          </div>
          
          <h3 style={{ marginTop: '25px' }}>⚡ Điều hướng hệ thống</h3>
          <Link to="/tintuc" className="back-btn">← Quay lại mục Tin Tức</Link>
          <Link to="/" className="back-btn home-btn">🏠 Về trang chủ chính</Link>
        </div>
      </div>
    </div>
  );
}

// ==========================================================================
// HỆ THỐNG CSS TOÀN DIỆN CHO TRANG TIN TỨC CHI TIẾT
// ==========================================================================
const tintucTruongCSS = `
  .c1-page { 
    max-width: 1200px; 
    margin: 0 auto; 
    padding: 15px; 
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
    background-color: #f8fafc; 
    color: #0f172a; 
  }

  /* HERO BANNER */
  .hero { 
    position: relative; 
    color: #ffffff; 
    padding: 60px 30px; 
    border-radius: 16px; 
    text-align: center; 
    margin-bottom: 30px; 
    overflow: hidden; 
    background: #0f172a;
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);
  }
  .hero-overlay { 
    position: absolute; 
    top: 0; left: 0; right: 0; bottom: 0; 
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.4) 0%, rgba(15, 23, 42, 0.9) 100%); 
    z-index: 1; 
  }
  .hero-content { position: relative; z-index: 2; max-width: 800px; margin: 0 auto; }
  .live-tag { background: #ef4444; color: #ffffff; padding: 6px 14px; font-size: 0.75rem; font-weight: 800; border-radius: 30px; display: inline-block; letter-spacing: 0.05em; margin-bottom: 15px; }
  .hero h1 { font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 850; margin: 0 0 15px 0; line-height: 1.2; text-shadow: 0 2px 8px rgba(0,0,0,0.5); }
  .hero p { font-size: clamp(0.95rem, 1.5vw, 1.1rem); color: #cbd5e1; line-height: 1.6; margin-bottom: 20px; }
  .hero-info { display: flex; justify-content: center; gap: 20px; font-size: 0.85rem; color: #f1f5f9; font-weight: 600; }

  /* LAYOUT CONTAINER */
  .article-container { display: grid; grid-template-columns: 1fr; gap: 25px; margin-top: 20px; }
  @media (min-width: 900px) {
    .article-container { grid-template-columns: 2.2fr 1fr; }
  }

  /* MAIN CONTENT */
  .main-content { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 25px; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
  .main-content h2 { font-size: 1.3rem; font-weight: 800; color: #1e293b; margin: 25px 0 15px 0; border-left: 4px solid #2563eb; padding-left: 10px; text-transform: uppercase; }
  .main-content h2:first-of-type { margin-top: 0; }
  .main-content p { font-size: 0.95rem; line-height: 1.7; color: #334155; margin: 0 0 15px 0; text-align: justify; }

  /* TEAMS GRID */
  .teams-grid-section { margin-bottom: 25px; background: #f1f5f9; padding: 15px; border-radius: 10px; }
  .teams-grid-section h2 { border-left-color: #eab308; margin-bottom: 15px; }
  .teams-grid-layout { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; }
  .team-card { padding: 12px 10px; background: #ffffff; border-radius: 8px; text-align: center; font-weight: 700; font-size: 0.85rem; color: #334155; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
  
  /* HIỆU ỨNG ĐỘI VÔ ĐỊCH */
  .team-card.champion-highlight { 
    background: #fef08a !important; 
    border: 2px solid #eab308 !important; 
    color: #854d0e !important; 
    transform: scale(1.03);
    box-shadow: 0 4px 10px rgba(234, 179, 8, 0.2);
  }

  /* QUOTE BOX */
  .quote-box { background: #f8fafc; border-left: 4px solid #10b981; padding: 15px 20px; margin: 25px 0; font-style: italic; color: #475569; font-size: 0.95rem; border-radius: 0 8px 8px 0; line-height: 1.6; }

  /* SIDEBAR */
  .sidebar { display: flex; flex-direction: column; gap: 15px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; height: fit-content; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
  .sidebar h3 { font-size: 1rem; font-weight: 800; color: #0f172a; margin: 0 0 5px 0; padding-bottom: 8px; border-bottom: 2px solid #f1f5f9; text-transform: uppercase; }
  .side-news { padding: 12px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #64748b; font-size: 0.88rem; line-height: 1.5; color: #475569; }
  .side-news strong { color: #ef4444; }

  /* BUTTONS */
  .back-btn { 
    display: block; 
    text-align: center; 
    background: #f1f5f9; 
    color: #334155; 
    text-decoration: none; 
    padding: 10px; 
    border-radius: 8px; 
    font-size: 0.85rem; 
    font-weight: 700; 
    transition: all 0.2s; 
    margin-top: 10px;
    border: 1px solid #e2e8f0;
  }
  .back-btn:hover { background: #e2e8f0; color: #0f172a; }
  .back-btn.home-btn { background: #2563eb; color: #ffffff; border-color: #2563eb; }
  .back-btn.home-btn:hover { background: #1d4ed8; }
`;