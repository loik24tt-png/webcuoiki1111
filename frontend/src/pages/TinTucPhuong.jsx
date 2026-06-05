// ========================= TinTucPhuong.jsx =========================
import { Link } from "react-router-dom";

export default function TinTucPhuong() {
  return (
    <div className="c1-page">
      {/* TÍCH HỢP CSS TRỰC TIẾP VÀO FILE */}
      <style>{tintucPhuongCSS}</style>

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="live-tag">🏆 CHUNG KẾT TRONG MƠ: MÙA GIẢI 2026</span>
          <h1>Chung Kết Cúp Các Phường Toàn Thành Phố: Trận Derby Nảy Lửa Ngôi Vương</h1>
          <p>Trận kinh điển giữa Phường Quyết Thắng và Phường Thống Nhất. Sự cổ vũ cuồng nhiệt của khán giả đã lấp kín chảo lửa phong trào tỉnh nhà.</p>
          <div className="hero-info">
            <span>🏟️ Sân bóng Đại học UDCK / Duy Tân</span>
            <span>📅 Tháng 05/2026</span>
          </div>
        </div>
      </div>

      {/* CONTENT CONTAINER */}
      <div className="article-container">
        <div className="main-content">
          <h2>📣 Không khí nghẹt thở tại "chảo lửa" Kon Tum</h2>
          <p>Giải đấu năm nay ghi nhận sự tham gia tranh tài của các đội bóng mạnh nhất đại diện cho khối phường xã khu vực thành phố. Sức nóng từ các khán đài và sự cổ vũ cuồng nhiệt của hàng nghìn người dân địa phương xung quanh sân chính là nét đẹp độc nhất vô nhị không thể thiếu mỗi chiều cuối tuần.</p>
          
          <h2>🔥 Diễn biến kịch tính trận Derby ngôi vương</h2>
          <p>Trận chung kết kinh điển giữa Phường Quyết Thắng và Phường Thống Nhất đã đẩy cảm xúc của người hâm mộ lên đỉnh điểm. Đúng tính chất của một trận Derby sinh tử, hai đội liên tục ăn miếng trả miếng với những pha phối hợp bóng ngắn tốc độ cao cực kỳ mãn nhãn.</p>
          <p>Phường Quyết Thắng tạo lợi thế dẫn trước, nhưng bản lĩnh kiên cường của Phường Thống Nhất đã giúp họ lội ngược dòng ngoạn mục ở những phút bù giờ cuối cùng, thiết lập một trong những chương kịch tính nhất lịch sử giải đấu phường.</p>

          <div className="quote-box">
            “Thắng bại là một phần của cuộc chơi, nhưng tinh thần cống hiến hết mình và sự cuồng nhiệt của khán giả phủi Kon Tum hôm nay mới là chiến thắng lớn nhất.” — Đội trưởng đại diện trận chung kết
          </div>

          <h2>📋 Thông tin bế mạc và hậu trường</h2>
          <p>Ngay sau khi tiếng còi mãn cuộc vang lên, Ban tổ chức giải đấu đã tiến hành lễ trao cúp và huy chương cho nhà vô địch. Đồng thời, một đêm Gala tổng kết ý nghĩa với sự đồng hành của các nhà tài trợ phong trào cũng đã được lên lịch nhằm thúc đẩy sự phát triển bền vững cho nền bóng đá phủi Kon Tum.</p>
          
          <div className="nav-buttons-block">
            <Link to="/tintuc" className="back-btn">← Trở về danh mục tin tức</Link>
            <Link to="/" className="back-btn home-btn">🏠 Về trang chủ chính</Link>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="sidebar">
          <h3>⚡ Kết Quả Chung Cuộc</h3>
          <div className="side-news">
            <p><strong>Chung Kết:</strong> P. Quyết Thắng 2 - 3 P. Thống Nhất</p>
          </div>
          <div className="side-news">
            <p><strong>Hạng 3:</strong> CLB Phường Quang Trung</p>
          </div>

          <h3 style={{ marginTop: '25px' }}>⭐ Vua Phá Lưới Toàn Giải</h3>
          <ul className="top-scorers-list">
            <li>
              <span className="player-name">Nguyễn Văn Thắng (P. Thống Nhất)</span>
              <span className="goals-count">7 bàn</span>
            </li>
            <li>
              <span className="player-name">Trần Tiến Đạt (P. Quyết Thắng)</span>
              <span className="goals-count">5 bàn</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ==========================================================================
// HỆ THỐNG CSS TOÀN DIỆN CHO TRANG TIN TỨC PHƯỜNG
// ==========================================================================
const tintucPhuongCSS = `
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
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.4) 0%, rgba(15, 23, 42, 0.95) 100%); 
    z-index: 1; 
  }
  .hero-content { position: relative; z-index: 2; max-width: 850px; margin: 0 auto; }
  .live-tag { background: #ef4444; color: #ffffff; padding: 6px 14px; font-size: 0.75rem; font-weight: 800; border-radius: 30px; display: inline-block; letter-spacing: 0.05em; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3); }
  .hero h1 { font-size: clamp(1.8rem, 4vw, 2.4rem); font-weight: 850; margin: 0 0 15px 0; line-height: 1.25; text-shadow: 0 2px 8px rgba(0,0,0,0.6); color: #fff; }
  .hero p { font-size: clamp(0.95rem, 1.5vw, 1.1rem); color: #cbd5e1; line-height: 1.6; margin-bottom: 20px; }
  .hero-info { display: flex; justify-content: center; gap: 25px; font-size: 0.85rem; color: #f1f5f9; font-weight: 600; }

  /* LAYOUT CONTAINER */
  .article-container { display: grid; grid-template-columns: 1fr; gap: 25px; margin-top: 20px; }
  @media (min-width: 900px) {
    .article-container { grid-template-columns: 2.2fr 1fr; }
  }

  /* MAIN CONTENT */
  .main-content { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 25px; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
  .main-content h2 { font-size: 1.25rem; font-weight: 800; color: #1e293b; margin: 25px 0 12px 0; border-left: 4px solid #ef4444; padding-left: 10px; text-transform: uppercase; letter-spacing: -0.01em; }
  .main-content h2:first-of-type { margin-top: 0; }
  .main-content p { font-size: 0.95rem; line-height: 1.7; color: #334155; margin: 0 0 16px 0; text-align: justify; }

  /* QUOTE BOX */
  .quote-box { background: #f8fafc; border-left: 4px solid #eab308; padding: 16px 20px; margin: 25px 0; font-style: italic; color: #475569; font-size: 0.95rem; border-radius: 0 8px 8px 0; line-height: 1.6; box-shadow: inset 0 0 8px rgba(0,0,0,0.01); }

  /* SIDEBAR */
  .sidebar { display: flex; flex-direction: column; gap: 15px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; height: fit-content; box-shadow: 0 1px 3px rgba(0,0,0,0.02); }
  .sidebar h3 { font-size: 0.95rem; font-weight: 800; color: #0f172a; margin: 0 0 5px 0; padding-bottom: 8px; border-bottom: 2px solid #f1f5f9; text-transform: uppercase; letter-spacing: 0.02em; }
  .side-news { padding: 12px; background: #fffafb; border-radius: 8px; border-left: 3px solid #ef4444; font-size: 0.88rem; line-height: 1.5; color: #475569; }
  .side-news strong { color: #ef4444; font-weight: 700; }

  /* SCORERS LIST */
  .top-scorers-list { list-style: none; padding: 0; margin: 0; }
  .top-scorers-list li { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px dashed #e2e8f0; font-size: 0.85rem; }
  .top-scorers-list li:last-child { border-bottom: none; }
  .player-name { font-weight: 600; color: #334155; }
  .goals-count { background: #fee2e2; color: #ef4444; font-weight: 800; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; }

  /* BUTTONS SYSTEM */
  .nav-buttons-block { display: flex; flex-direction: column; gap: 10px; margin-top: 30px; border-top: 1px solid #f1f5f9; padding-top: 20px; }
  @media (min-width: 480px) {
    .nav-buttons-block { flex-direction: row; }
  }
  .back-btn { 
    display: block; 
    text-align: center; 
    background: #f1f5f9; 
    color: #334155; 
    text-decoration: none; 
    padding: 10px 20px; 
    border-radius: 8px; 
    font-size: 0.85rem; 
    font-weight: 700; 
    transition: all 0.2s; 
    border: 1px solid #e2e8f0;
    flex: 1;
  }
  .back-btn:hover { background: #e2e8f0; color: #0f172a; }
  .back-btn.home-btn { background: #0f172a; color: #ffffff; border-color: #0f172a; }
  .back-btn.home-btn:hover { background: #1e293b; }
`;