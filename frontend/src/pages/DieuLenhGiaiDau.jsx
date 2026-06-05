import React, { useState } from "react";

export default function DieuLeGiaiDau({ onBack }) {
  // State quản lý xem đang chọn xem giải đấu nào ("kontum" hoặc "sinhvien")
  const [activeTab, setActiveTab] = useState("kontum");

  return (
    <div className="kt-regulation-wrapper">
      {/* NHÚNG BỘ CSS NÂNG CẤP - KẾT HỢP HÌNH ẢNH VÀ HIỆU ỨNG CHUYÊN NGHIỆP */}
      <style>{customRegulationCSS}</style>
      
      {/* HEADER ĐIỀU LỆ */}
      <div className="kt-reg-header">
        <div className="kt-reg-header-left">
          <h2 className="kt-reg-title">📜 ĐIỀU LỆ HỆ THỐNG GIẢI BÓNG PHONG TRÀO TẠI KON TUM</h2>
          <p className="kt-reg-subtitle">Ban hành kèm theo Quyết định của Ban Tổ Chức giải đấu mùa giải 2026</p>
        </div>
        
        {/* Nút quay lại */}
        {onBack && (
          <button onClick={onBack} className="kt-btn-back">
            ← Quay Lại Lịch Thi Đấu
          </button>
        )}
      </div>

      {/* HỆ THỐNG TAB ĐIỀU HƯỚNG CHỌN GIẢI ĐẤU */}
      <div className="kt-reg-tabs">
        <button 
          className={`kt-tab-btn ${activeTab === "kontum" ? "active" : ""}`}
          onClick={() => setActiveTab("kontum")}
        >
          ⚽ Giải Phường Kon Tum Mở Rộng 2026
        </button>
        <button 
          className={`kt-tab-btn ${activeTab === "sinhvien" ? "active" : ""}`}
          onClick={() => setActiveTab("sinhvien")}
        >
          🎓 Giải Bóng Đá Sinh Viên UDCK
        </button>
      </div>

      {/* HIỂN THỊ NỘI DUNG DỰA TRÊN TAB ĐƯỢC CHỌN */}
      {activeTab === "kontum" ? (
        /* ================= BẢNG 1: GIẢI VÔ ĐỊCH KON TUM ================= */
        <div className="kt-reg-grid fade-in">
          {/* CỘT TRÁI: ĐIỀU LỆ GIẢI VÔ ĐỊCH */}
          <div className="kt-reg-sections">
            
            {/* THẺ 01 */}
            <div className="kt-reg-card premium-border">
              <div className="kt-card-body">
                <div className="kt-card-text">
                  <h3 className="kt-card-title">01. Đối tượng & Hồ sơ (Giải Vô Địch)</h3>
                  <ul className="kt-card-list">
                    <li>Vận động viên là công dân nam có hộ khẩu thường trú hoặc đang sinh sống, làm việc tại Kon Tum.</li>
                    <li>Mỗi câu lạc bộ/đội bóng được phép đăng ký tối đa 25 cầu thủ và tối thiểu 14 cầu thủ.</li>
                    <li>Hồ sơ bao gồm: Đơn đăng ký theo mẫu, ảnh thẻ 3x4, và bản gốc CCCD để đối chiếu trước trận.</li>
                  </ul>
                </div>
                <div className="kt-card-img-holder">
                  <img src="/dieulenh1.jpg" alt="Hồ sơ đăng ký" />
                </div>
              </div>
            </div>

            {/* THẺ 02 */}
            <div className="kt-reg-card premium-border">
              <div className="kt-card-body">
                <div className="kt-card-text">
                  <h3 className="kt-card-title">02. Thể thức & Luật thi đấu</h3>
                  <ul className="kt-card-list">
                    <li>Áp dụng luật thi đấu bóng đá sân 7 người do Cục Thể dục thể thao ban hành.</li>
                    <li>Thi đấu vòng tròn tính điểm tại vòng bảng để chọn ra các đội vào vòng bán kết và chung kết.</li>
                    <li>Thời gian trận đấu gồm 2 hiệp, mỗi hiệp diễn ra trong vòng 25 phút, nghỉ giữa hiệp 10 phút.</li>
                  </ul>
                </div>
                <div className="kt-card-img-holder">
                  <img src="/dieulenh2.jpg" alt="Luật thi đấu" />
                </div>
              </div>
            </div>

            {/* THẺ 03 */}
            <div className="kt-reg-card premium-border">
              <div className="kt-card-body">
                <div className="kt-card-text">
                  <h3 className="kt-card-title">03. Quy định kỷ luật</h3>
                  <ul className="kt-card-list">
                    <li>Đội bóng tự ý bỏ cuộc hoặc đến muộn quá 15 phút sẽ bị xử thua 0-3 và chịu phạt từ BTC.</li>
                    <li>Trường hợp có hành vi bạo lực, xúc phạm trọng tài sẽ bị tước quyền thi đấu giải ngay lập tức.</li>
                  </ul>
                </div>
                <div className="kt-card-img-holder">
                  <img src="/dieulenh3.jpg" alt="Kỷ luật" />
                </div>
              </div>
            </div>
          </div>

          {/* CỘT PHẢI: GIẢI THƯỞNG GIẢI VÔ ĐỊCH */}
          <div className="kt-prize-sidebar" style={{ '--bg-url': "url('/ronaldo.jpg')" }}>
            <div className="kt-sidebar-overlay"></div>
            
            <div className="kt-sidebar-content">
              <h3 className="kt-prize-header">💰 Giải Thưởng Vô Địch</h3>
              
              <div className="kt-prize-item gold-glow">
                <div className="kt-prize-info">
                  <span className="kt-prize-medal">🥇</span>
                  <div>
                    <p className="kt-prize-name">Đội Vô Địch</p>
                    <p className="kt-prize-detail">Cúp vàng + Huy chương vàng + Cờ lưu niệm</p>
                  </div>
                </div>
                <span className="kt-prize-value text-gold">15.000.000đ</span>
              </div>

              <div className="kt-prize-item">
                <div className="kt-prize-info">
                  <span className="kt-prize-medal">🥈</span>
                  <div>
                    <p className="kt-prize-name">Đội Á Quân</p>
                    <p className="kt-prize-detail">Huy chương bạc + Cờ lưu niệm</p>
                  </div>
                </div>
                <span className="kt-prize-value-silver">10.000.000đ</span>
              </div>

              <div className="kt-prize-item">
                <div className="kt-prize-info">
                  <span className="kt-prize-medal">🥉</span>
                  <div>
                    <p className="kt-prize-name">Đồng Hạng Ba</p>
                    <p className="kt-prize-detail">Huy chương đồng + Cờ lưu niệm</p>
                  </div>
                </div>
                <span className="kt-prize-value-bronze">5.000.000đ</span>
              </div>

              <div className="kt-sub-prizes">
                <p className="kt-sub-title">🏅 Giải Thưởng Cá Nhân</p>
                <div className="kt-sub-row">
                  <span>⚽ Vua phá lưới:</span>
                  <span className="kt-sub-value">1.000.000đ</span>
                </div>
                <div className="kt-sub-row">
                  <span>🧤 Thủ môn xuất sắc:</span>
                  <span className="kt-sub-value">1.000.000đ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= BẢNG 2: GIẢI SINH VIÊN UDCK ================= */
        <div className="kt-reg-grid fade-in">
          {/* CỘT TRÁI: ĐIỀU LỆ GIẢI SINH VIÊN */}
          <div className="kt-reg-sections">
            
            {/* THẺ 01 - STUDENT */}
            <div className="kt-reg-card-student premium-border-student">
              <div className="kt-card-body">
                <div className="kt-card-text">
                  <h3 className="kt-card-title">01. Đối tượng & Điều kiện (Giải Sinh Viên)</h3>
                  <ul className="kt-card-list">
                    <li>Cầu thủ phải là học sinh, sinh viên hiện đang theo học hệ chính quy, liên thông tại UDCK.</li>
                    <li>Không giới hạn số lượng đội đăng ký theo từng khoa, khóa học hoặc chi đoàn.</li>
                    <li>Hồ sơ bắt buộc: <strong>Thẻ sinh viên còn hiệu lực</strong> kèm CCCD đối chiếu.</li>
                  </ul>
                </div>
                <div className="kt-card-img-holder">
                  <img src="/dieulenh5.jpg" alt="Sinh viên" />
                </div>
              </div>
            </div>

            {/* THẺ 02 - STUDENT */}
            <div className="kt-reg-card-student premium-border-student">
              <div className="kt-card-body">
                <div className="kt-card-text">
                  <h3 className="kt-card-title">02. Quy định kỹ thuật & Thẻ phạt</h3>
                  <ul className="kt-card-list">
                    <li>Áp dụng luật thi đấu bóng đá 7 người sân cỏ nhân tạo do nhà trường tổ chức.</li>
                    <li>Mỗi hiệp đấu kéo dài 20 phút (nghỉ giữa hiệp 5 phút để bảo đảm thể lực cho sinh viên).</li>
                    <li>Các đội bắt buộc phải chuẩn bị trang phục thi đấu thể thao đồng bộ, có số áo rõ ràng.</li>
                  </ul>
                </div>
                <div className="kt-card-img-holder">
                  <img src="/dieulenhthe.jpg" alt="Sân cỏ" />
                </div>
              </div>
            </div>

            {/* THẺ 03 - STUDENT */}
            <div className="kt-reg-card-student premium-border-student">
              <div className="kt-card-body">
                <div className="kt-card-text">
                  <h3 className="kt-card-title">03. Tinh thần cao thượng (Fair-Play)</h3>
                  <ul className="kt-card-list">
                    <li>Đề cao tinh thần giao lưu, học hỏi, nghiêm cấm các hành vi phi thể thao, bạo lực.</li>
                    <li>Đội bóng nào có cổ động viên tràn vào sân gây rối sẽ bị xử thua cuộc ngay lập tức.</li>
                  </ul>
                </div>
                <div className="kt-card-img-holder">
                  <img src="/dieulenh4.jpg" alt="Fairplay" />
                </div>
              </div>
            </div>
          </div>

          {/* CỘT PHẢI: GIẢI THƯỞNG GIẢI SINH VIÊN */}
          <div className="kt-prize-sidebar student-theme" style={{ '--bg-url': "url('/messi.jpg')" }}>
            <div className="kt-sidebar-overlay text-blue-overlay"></div>
            
            <div className="kt-sidebar-content">
              <h3 className="kt-prize-header" style={{ color: "#38bdf8", borderColor: "rgba(56,189,248,0.2)" }}>🏆 Giải Thưởng Sinh Viên</h3>
              
              <div className="kt-prize-item blue-glow">
                <div className="kt-prize-info">
                  <span className="kt-prize-medal">🏆</span>
                  <div>
                    <p className="kt-prize-name">Nhất Toàn Đoàn</p>
                    <p className="kt-prize-detail">Cúp vô địch + Huy chương vàng + Cờ giải</p>
                  </div>
                </div>
                <span className="kt-prize-value" style={{ color: "#38bdf8" }}>5.000.000đ</span>
              </div>

              <div className="kt-prize-item">
                <div className="kt-prize-info">
                  <span className="kt-prize-medal">🥈</span>
                  <div>
                    <p className="kt-prize-name">Giải Nhì</p>
                    <p className="kt-prize-detail">Huy chương bạc + Cờ giải</p>
                  </div>
                </div>
                <span className="kt-prize-value-silver">3.000.000đ</span>
              </div>

              <div className="kt-prize-item">
                <div className="kt-prize-info">
                  <span className="kt-prize-medal">🥉</span>
                  <div>
                    <p className="kt-prize-name">Giải Ba</p>
                    <p className="kt-prize-detail">Huy chương đồng + Cờ giải</p>
                  </div>
                </div>
                <span className="kt-prize-value-bronze">1.500.000đ</span>
              </div>

              <div className="kt-sub-prizes" style={{ borderColor: "rgba(56,189,248,0.2)" }}>
                <p className="kt-sub-title" style={{ color: "#94a3b8" }}>🏅 Giải Phụ Sinh Viên</p>
                <div className="kt-sub-row">
                  <span>🔥 Vua phá lưới UDCK:</span>
                  <span className="kt-sub-value" style={{ color: "#38bdf8" }}>500.000đ</span>
                </div>
                <div className="kt-sub-row">
                  <span>📣 Đội cổ vũ cuồng nhiệt:</span>
                  <span className="kt-sub-value" style={{ color: "#38bdf8" }}>500.000đ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================================================
// BỘ CSS THIẾT KẾ MỚI KẾT HỢP BACKGROUND IMAGE & CARD IMAGE LAYOUT
// ==========================================================================
const customRegulationCSS = `
  .kt-regulation-wrapper {
    max-width: 1200px;
    margin: 1.5rem auto;
    padding: 0 1rem;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1e293b;
  }

  /* KHỐI TIÊU ĐỀ */
  .kt-reg-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    padding-bottom: 1.25rem;
    border-bottom: 2px solid #e2e8f0;
    margin-bottom: 1.5rem;
  }
  
  .kt-reg-header-left {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .kt-reg-title {
    font-size: 1.45rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: -0.01em;
  }

  .kt-reg-subtitle {
    font-size: 0.875rem;
    color: #64748b;
    margin: 0;
  }

  .kt-btn-back {
    padding: 0.55rem 1.1rem;
    font-size: 0.85rem;
    font-weight: 700;
    color: #fff;
    background-color: #0f172a;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
  }
  .kt-btn-back:hover {
    background-color: #10b981;
    transform: translateY(-1px);
  }

  /* THANH CHUYỂN ĐỔI TAB ĐIỀU LỆ */
  .kt-reg-tabs {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    background-color: #f1f5f9;
    padding: 6px;
    border-radius: 12px;
    max-width: fit-content;
  }

  .kt-tab-btn {
    padding: 0.65rem 1.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    border: none;
    background: none;
    color: #64748b;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .kt-tab-btn.active {
    background-color: #ffffff;
    color: #0f172a;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  }

  /* CHIA LƯỚI 2 CỘT */
  .kt-reg-grid {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 1.5rem;
    align-items: flex-start;
  }

  .kt-reg-sections {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  /* THẺ ĐIỀU LỆ CÓ LAYOUT CHỨA ẢNH */
  .kt-reg-card, .kt-reg-card-student {
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 1.5rem;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
    transition: all 0.25s ease;
    overflow: hidden;
  }

  .kt-reg-card:hover, .kt-reg-card-student:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 20px -3px rgba(0,0,0,0.06);
  }

  .premium-border { border-left: 5px solid #10b981; }
  .premium-border-student { border-left: 5px solid #0284c7; }

  /* Chia khung văn bản và ảnh theo tỉ lệ đẹp */
  .kt-card-body {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    justify-content: space-between;
  }

  .kt-card-text {
    flex: 1;
  }

  /* Khối giữ ảnh và bo góc */
  .kt-card-img-holder {
    width: 110px;
    height: 110px;
    flex-shrink: 0;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgba(0,0,0,0.08);
  }

  .kt-card-img-holder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .kt-reg-card:hover .kt-card-img-holder img,
  .kt-reg-card-student:hover .kt-card-img-holder img {
    transform: scale(1.08);
  }

  .kt-card-title {
    font-size: 1.1rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0 0 0.75rem 0;
  }

  .kt-card-list {
    margin: 0;
    padding-left: 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .kt-card-list li {
    font-size: 0.9rem;
    line-height: 1.5;
    color: #475569;
  }

  /* CỘT SIDEBAR GIẢI THƯỞNG CÓ HÌNH NỀN STADIUM SÂN VẬN ĐỘNG */
  .kt-prize-sidebar {
    position: relative;
    background-color: #0f172a;
    background-image: var(--bg-url);
    background-size: cover;
    background-position: center;
    border-radius: 20px;
    color: #ffffff;
    box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.15);
    overflow: hidden;
    min-height: 480px;
  }

  /* Lớp phủ mờ giúp chữ hiển thị cực kỳ rõ ràng trên nền ảnh */
  .kt-sidebar-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(15, 23, 42, 0.85) 0%, rgba(6, 78, 59, 0.95) 100%);
    z-index: 1;
  }

  .text-blue-overlay {
    background: linear-gradient(to bottom, rgba(15, 23, 42, 0.85) 0%, rgba(3, 70, 109, 0.95) 100%);
  }

  .kt-sidebar-content {
    position: relative;
    z-index: 2;
    padding: 1.75rem;
  }

  .kt-prize-header {
    font-size: 1.15rem;
    font-weight: 800;
    margin: 0 0 1.5rem 0;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #10b981;
    border-bottom: 1px solid rgba(255,255,255,0.15);
    padding-bottom: 0.75rem;
  }

  /* Vật phẩm giải thưởng dạng Thẻ nổi mica mờ (Glassmorphism) */
  .kt-prize-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255, 255, 255, 0.07);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 0.9rem;
    border-radius: 12px;
    margin-bottom: 0.85rem;
    transition: all 0.2s ease;
  }
  
  .kt-prize-item:hover {
    transform: scale(1.02);
    background: rgba(255, 255, 255, 0.12);
  }

  .gold-glow {
    border-color: rgba(251, 191, 36, 0.4);
    box-shadow: 0 0 15px rgba(251, 191, 36, 0.2);
  }
  
  .blue-glow {
    border-color: rgba(56, 189, 248, 0.4);
    box-shadow: 0 0 15px rgba(56, 189, 248, 0.2);
  }

  .kt-prize-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .kt-prize-medal {
    font-size: 1.5rem;
  }

  .kt-prize-name {
    font-size: 0.95rem;
    font-weight: 700;
    margin: 0;
    color: #fff;
  }

  .kt-prize-detail {
    font-size: 0.75rem;
    color: #cbd5e1;
    margin: 3px 0 0 0;
  }

  .kt-prize-value {
    font-size: 1.1rem;
    font-weight: 900;
  }
  
  .text-gold { color: #fbbf24; }
  .kt-prize-value-silver { font-size: 1.1rem; font-weight: 900; color: #f1f5f9; }
  .kt-prize-value-bronze { font-size: 1.1rem; font-weight: 900; color: #f97316; }

  .kt-sub-prizes {
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .kt-sub-title {
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    color: #94a3b8;
    margin: 0 0 0.75rem 0;
  }

  .kt-sub-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    margin-bottom: 0.6rem;
    color: #e2e8f0;
    background: rgba(255,255,255,0.03);
    padding: 6px 10px;
    border-radius: 6px;
  }

  .kt-sub-value {
    font-weight: 700;
    color: #10b981;
  }

  /* HIỆU ỨNG ANIMATION FADE IN */
  .fade-in {
    animation: fadeInEffect 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  @keyframes fadeInEffect {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* TƯƠNG THÍCH ĐIỆN THOẠI */
  @media (max-width: 850px) {
    .kt-reg-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
    .kt-btn-back { width: 100%; text-align: center; }
    .kt-reg-grid { grid-template-columns: 1fr; }
    .kt-prize-sidebar { min-height: auto; }
    .kt-reg-tabs { width: 100%; max-width: 100%; }
    .kt-tab-btn { flex: 1; text-align: center; padding: 0.6rem 0.5rem; font-size: 0.8rem; }
    .kt-card-body { flex-direction: column-reverse; align-items: flex-start; gap: 1rem; }
    .kt-card-img-holder { width: 100%; height: 140px; }
  }
`;