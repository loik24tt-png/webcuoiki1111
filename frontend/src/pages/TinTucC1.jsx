import React from "react";
import { useNavigate } from "react-router-dom"; // Thay đổi: Sử dụng useNavigate thay vì Link

export default function TinTucC1() {
  const navigate = useNavigate(); // Khởi tạo hook điều hướng lùi trang an toàn

  return (
    <div className="kt-hssv-page">
      <style>{hssvPureCSS}</style>

      {/* HERO BANNER GIẢI ĐẤU ĐẠI HỌC UDCK */}
      <div className="hero-hssv">
        <div className="hero-overlay-hssv"></div>
        <div className="hero-content-hssv">
          <span className="live-tag-hssv">🔥 CẬP NHẬT VÒNG BẢNG UDCK CHAMPIONS LEAGUE</span>
          <h1>
            Giải Bóng Đá Truyền Thống UDCK 2026: Sức Trẻ Sinh Viên Tạo Nên Địa Chấn
          </h1>
          <p>
            Loạt trận mở màn giải bóng đá sinh viên Phân hiệu Đại học Đà Nẵng tại Kon Tum chứng kiến sự bùng nổ của các tài năng trẻ. 
            Liên quân các Khoa Kinh tế, Kỹ thuật - Công nghệ đã cống hiến những trận cầu mãn nhãn và đầy toan tính chiến thuật.
          </p>
          <div className="hero-info-hssv">
            <span>🏆 Giải Bóng Đá Sinh Viên Nội Bộ Truyền Thống - Đại Học UDCK</span>
            <span>🕒 Cập nhật: 02/06/2026</span>
            <span>👁️ 8,900 lượt tiếp cận nội bộ</span>
          </div>
        </div>
      </div>

      {/* BỐ CỤC NỘI DUNG CHÍNH & SIDEBAR BẢNG ĐIỀU HÀNH */}
      <div className="article-container-hssv">
        
        {/* NỘI DUNG BÀI VIẾT & SỐ LIỆU */}
        <div className="main-content-hssv">
          <p className="intro-hssv">
            Sau những ngày tranh tài kịch tính đầu tiên tại Cụm sân bóng đá cỏ nhân tạo nhà trường, giải đấu truyền thống UDCK năm 2026 đã xác định được những cục diện vô cùng bất ngờ giữa liên quân các khóa hệ đại học chính quy.
          </p>

          <h2>🔥 Khối Kỹ thuật - Công nghệ: Sức trẻ và lối đá tấn công vũ bão</h2>
          <p>
            Tại Bảng A, các cầu thủ trẻ đến từ Liên quân Khoa Công nghệ thông tin & Kỹ thuật đã cống hiến một trận cầu cởi mở, không ngại va chạm trước các đàn anh khóa trên. Sự cơ động của tuyến giữa giúp đội bóng liên tục áp đặt lối chơi pressing tầm cao và khép lại chiến thắng thuyết phục kịch tính.
          </p>
          <p>
            Trong khi đó, đại diện của tân sinh viên K19 cũng gây bất ngờ lớn khi cầm hòa ứng cử viên vô địch là tập thể Cựu sinh viên UDCK nhờ cú đúp bàn thắng từ các tình huống phản công nhanh sắc lẹm ở những phút bù giờ cuối cùng.
          </p>

          {/* HỘP DỮ LIỆU TỰ ĐỘNG: BẢNG XẾP HẠNG LÂM THỜI VÒNG BẢNG */}
          <div className="data-box-hssv">
            <h3>📊 Cục Diện Điểm Số Vòng Bảng Lâm Thời UDCK</h3>
            <div className="table-responsive-hssv">
              <table className="mini-table-hssv">
                <thead>
                  <tr>
                    <th>Đội bóng sinh viên (Bảng A)</th>
                    <th align="center">Trận</th>
                    <th align="center">Hiệu số</th>
                    <th align="center">Điểm</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>🛡️ K16 Kinh Tế & Quản Trị Doanh Nghiệp</strong></td>
                    <td align="center">2</td>
                    <td align="center">+4</td>
                    <td align="center" className="txt-bold-blue">6</td>
                  </tr>
                  <tr>
                    <td>⚡ Liên quân K17 Kỹ thuật - CNTT</td>
                    <td align="center">2</td>
                    <td align="center">+1</td>
                    <td align="center" className="txt-bold-blue">4</td>
                  </tr>
                  <tr>
                    <td>🦁 CLB Cựu Sinh Viên UDCK Kon Tum</td>
                    <td align="center">2</td>
                    <td align="center">-1</td>
                    <td align="center" className="txt-bold-blue">1</td>
                  </tr>
                  <tr>
                    <td>🦅 Tân Sinh Viên K19 Liên Quân</td>
                    <td align="center">2</td>
                    <td align="center">-4</td>
                    <td align="center" className="txt-bold-blue">0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <h2>⚽ Khối Kinh Tế & Luật: Đẳng cấp phối hợp chiến thuật</h2>
          <p>
            Khác với sự cởi mở tràn đầy năng lượng của khối Kỹ thuật, các đội tuyển thuộc khối ngành Kinh tế và Luật nhập cuộc vô cùng toan tính, khoa học. Đội K16 thể hiện sự vượt trội về mặt kinh nghiệm trận mạc lẫn chiến thuật khi kiểm soát hoàn toàn thời lượng giữ bóng và giành chiến thắng nhẹ nhàng trước các lớp đàn em.
          </p>
          
          {/* QUOTE BOX NỀN TỐI ĐẬM VIỀN VÀNG THEO ẢNH MINH HỌA */}
          <div className="quote-box-hssv">
            "Sự chuyên nghiệp tạo nên thương hiệu. Hãy cùng nhau xây dựng cộng đồng bóng đá phủi Kon Tum vững mạnh và văn minh!"
            <span className="quote-author">— Đại diện Ban Tổ Chức Giải Bóng Đá UDCK 2026</span>
          </div>

          <p>
            Lượt trận cuối cùng của vòng bảng sẽ diễn ra vào cuối tuần này tại sân bóng nội bộ trường để quyết định các tấm vé vào vòng Bán kết trực tiếp. Kính mời quý thầy cô cùng toàn thể các bạn sinh viên đến sân trung tâm để tiếp sức cho các đội bóng.
          </p>

          {/* SỬA ĐỔI CHÍNH: Thay Link bằng button với sự kiện onClick của useNavigate */}
          <div className="back-btn-container">
            <button onClick={() => navigate(-1)} className="back-btn-hssv">
              ← Quay lại Mục Tin Tức
            </button>
          </div>
        </div>

        {/* SIDEBAR TỔNG HỢP TIỆN ÍCH GIẢI ĐẤU */}
        <div className="sidebar-hssv">
          <h3>📅 Lịch Lượt Trận Cuối Sân UDCK</h3>

          <div className="side-match-item">
            <div className="match-meta-hssv">🏟️ Sân Trường UDCK (Sân 1) - 16:00</div>
            <div className="match-teams-hssv">
              <span>K17 Kỹ thuật - CNTT</span>
              <span className="vs-badge">VS</span>
              <span>Cựu Sinh Viên UDCK</span>
            </div>
            <small className="match-type-hssv">Tranh tấm vé quyết định - Bảng A</small>
          </div>

          <div className="side-match-item">
            <div className="match-meta-hssv">🏟️ Sân Trường UDCK (Sân 2) - 17:15</div>
            <div className="match-teams-hssv">
              <span>K16 Kinh Tế</span>
              <span className="vs-badge">VS</span>
              <span>Tân Sinh Viên K19</span>
            </div>
            <small className="match-type-hssv">Cạnh tranh ngôi đầu bảng - Bảng A</small>
          </div>

          <div className="side-widget-hssv">
            <h4>⚠️ Thông báo từ Ban kỷ luật UDCK</h4>
            <p>Vận động viên Nguyễn Hoàng Nam (Số 7 - Đội K19) chính thức bị đình chỉ làm nhiệm vụ và thi đấu tại lượt trận tới do đã nhận đủ số lượng thẻ phạt quy định.</p>
          </div>

          <div className="side-widget-hssv bg-blue-hssv">
            <h4>📢 Nhắc nhở các Đội trưởng!</h4>
            <p>Hạn chót để ban cán sự các đội kiểm tra tư cách nhân sự sinh viên, rà soát mã số sinh viên chính quy và hồ sơ thi đấu trên hệ thống quản lý là 17h00 ngày thứ Năm.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================================================
// HỆ THỐNG CSS ĐỘC LẬP CHO TRANG VÒNG BẢNG HỌC ĐƯỜNG MỞ RỘNG
// ==========================================================================
const hssvPureCSS = `
  .kt-hssv-page {
    max-width: 1100px;
    margin: 0 auto;
    padding: 20px 16px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    color: #1e293b;
    background-color: #ffffff;
  }

  /* HERO AREA */
  .hero-hssv {
    position: relative;
    min-height: 280px;
    border-radius: 16px;
    overflow: hidden;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    background: #1e3a8a;
  }
  .hero-overlay-hssv {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(29, 78, 216, 0.3) 0%, rgba(15, 23, 42, 0.95) 100%);
  }
  .hero-content-hssv {
    position: relative;
    z-index: 2;
    padding: 32px;
    color: #ffffff;
  }
  .live-tag-hssv {
    background: #0284c7;
    color: #fff;
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 700;
    border-radius: 4px;
    letter-spacing: 0.05em;
    display: inline-block;
    margin-bottom: 12px;
  }
  .hero-content-hssv h1 {
    font-size: clamp(1.4rem, 3.5vw, 1.9rem);
    font-weight: 800;
    margin: 0 0 10px 0;
    line-height: 1.3;
  }
  .hero-content-hssv p {
    color: #cbd5e1;
    font-size: 0.95rem;
    margin: 0 0 20px 0;
    max-width: 800px;
    line-height: 1.5;
  }
  .hero-info-hssv {
    display: flex;
    gap: 20px;
    font-size: 0.8rem;
    color: #94a3b8;
    flex-wrap: wrap;
  }

  /* CONTAINER CONTENT & SIDEBAR */
  .article-container-hssv {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 32px;
  }

  /* MAIN CONTENT LEFT */
  .main-content-hssv .intro-hssv {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #334155;
    font-weight: 500;
    margin-bottom: 20px;
  }
  .main-content-hssv h2 {
    font-size: 1.3rem;
    font-weight: 800;
    color: #0f172a;
    margin: 28px 0 14px 0;
    border-left: 4px solid #1d4ed8;
    padding-left: 10px;
  }
  .main-content-hssv p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #475569;
    margin-bottom: 16px;
    text-align: justify;
  }

  /* DATA BOX & TABLE VÒNG BẢNG */
  .data-box-hssv {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 20px;
    margin: 24px 0;
  }
  .data-box-hssv h3 {
    margin: 0 0 14px 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1e3a8a;
  }
  .table-responsive-hssv { overflow-x: auto; }
  .mini-table-hssv {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }
  .mini-table-hssv th {
    background: #e2e8f0;
    color: #334155;
    padding: 10px;
    text-align: left;
    font-weight: 600;
  }
  .mini-table-hssv td {
    padding: 10px;
    border-bottom: 1px solid #e2e8f0;
    color: #475569;
  }
  .txt-bold-blue { font-weight: 700; color: #1d4ed8; }

  /* QUOTE BOX */
  .quote-box-hssv {
    position: relative;
    background-color: #0f172a;
    color: #f8fafc;
    padding: 30px;
    border-radius: 14px;
    font-style: italic;
    font-size: 1.05rem;
    line-height: 1.6;
    margin: 30px 0;
    text-align: center;
    border-left: 5px solid #f59e0b;
    box-shadow: 0 4px 15px rgba(15, 23, 42, 0.1);
  }
  .quote-author {
    display: block;
    margin-top: 12px;
    font-size: 0.85rem;
    color: #94a3b8;
    font-weight: 600;
    not-italic: true;
  }

  /* CSS CHO BUTTON QUAY LẠI MỚI (FIX TRẮNG TRANG) */
  .back-btn-container {
    margin-top: 35px;
    padding-top: 20px;
    border-top: 1px solid #e2e8f0;
  }
  .back-btn-hssv {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #1d4ed8;
    color: #ffffff;
    font-weight: 700;
    font-size: 0.95rem;
    padding: 12px 24px;
    border: none; /* Xóa viền button mặc định */
    border-radius: 8px;
    transition: all 0.2s ease-in-out;
    box-shadow: 0 2px 6px rgba(29, 78, 216, 0.2);
    cursor: pointer;
  }
  .back-btn-hssv:hover {
    background-color: #1e40af;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(29, 78, 216, 0.3);
  }

  /* SIDEBAR RIGHT */
  .sidebar-hssv h3 {
    font-size: 0.95rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0 0 16px 0;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }
  .side-match-item {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 12px;
  }
  .match-meta-hssv { font-size: 0.7rem; color: #64748b; margin-bottom: 6px; font-weight: 500; }
  .match-teams-hssv {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.85rem;
    font-weight: 700;
    color: #1e293b;
  }
  .vs-badge {
    background: #f1f5f9;
    color: #64748b;
    font-size: 0.65rem;
    padding: 2px 6px;
    border-radius: 4px;
  }
  .match-type-hssv { display: block; font-size: 0.7rem; color: #94a3b8; margin-top: 6px; }

  .side-widget-hssv {
    background: #fffdfa;
    border: 1px solid #fef08a;
    border-radius: 10px;
    padding: 14px;
    margin-top: 16px;
  }
  .side-widget-hssv h4 { margin: 0 0 6px 0; font-size: 0.85rem; font-weight: 700; color: #a16207; }
  .side-widget-hssv p { margin: 0; font-size: 0.75rem; color: #713f12; line-height: 1.4; }
  
  .side-widget-hssv.bg-blue-hssv {
    background: #f0fdfa;
    border-color: #99f6e4;
  }
  .side-widget-hssv.bg-blue-hssv h4 { color: #0d9488; }
  .side-widget-hssv.bg-blue-hssv p { color: #115e59; }

  /* RESPONSIVE */
  @media (max-width: 850px) {
    .article-container-hssv { grid-template-columns: 1fr; gap: 24px; }
    .hero-hssv { min-height: 220px; }
  }
`;