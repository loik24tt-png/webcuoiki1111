import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// =========================================================================
// API CONFIG
// =========================================================================
const API_URL = "http://localhost:3001";

// =========================================================================
// FALLBACK MOCK DATA (Dữ liệu hệ thống giải đấu phong trào)
// =========================================================================
const FALLBACK_NEWS = [
  {
    id: 1,
    title: "🏆 Chung Kết Cúp Các Phường Toàn Thành Phố",
    description: "Trận derby nảy lửa giữa Phường Quyết Thắng và Phường Thống Nhất tranh ngôi vương.",
    image_url: "/truong.jpg",
    link_path: "/tintuc-truong",
    tag: "HOT",
    category: "Giải Sân 5"
  },
  {
    id: 2,
    title: "🔥 Khai Mạc Giải Bóng Đá Lão Tướng U40 Kon Tum",
    description: "Sự trở lại của các huyền thoại sân phủi một thời, hứa hẹn những trận cầu đầy kỹ thuật.",
    image_url: "/phuong.jpg",
    link_path: "/tintuc-phuong",
    tag: "NEW",
    category: "Giải Vô Địch Phường"
  },
  {
    id: 3,
    title: "⚽ Vòng Bảng Giải Học Sinh - Sinh Viên Mở Rộng",
    description: "Những cơn mưa bàn thắng và sự bùng nổ của các tài năng trẻ ngay lượt trận đầu tiên.",
    image_url: "/sinhvien.jpg",
    link_path: "/tintuc-c1",
    tag: "TRENDING",
    category: "Giải Trẻ"
  },
];

// =========================================================================
// MAIN COMPONENT
// =========================================================================
export default function TinTuc() {
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [time, setTime] = useState(new Date().toLocaleString());
  const [loading, setLoading] = useState(true);

  // Cập nhật đồng hồ mỗi giây
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setTime(new Date().toLocaleString());
    }, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  // Lấy dữ liệu tin tức từ cơ sở dữ liệu
  useEffect(() => {
    setLoading(true);

    const fetchData = async () => {
      try {
        const newsRes = await fetch(`${API_URL}/news`);
        let newsData = [];

        if (newsRes.ok) {
          newsData = await newsRes.json();
          newsData = newsData.map(item => ({
            id: item.id,
            title: item.title,
            desc: item.description,
            image: item.image_url,
            link: item.link_path,
            tag: item.tag,
            category: item.category
          }));
        } else {
          newsData = FALLBACK_NEWS;
        }

        setNews(newsData);
        setFilteredNews(newsData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching news:", err);
        setNews(FALLBACK_NEWS);
        setFilteredNews(FALLBACK_NEWS);
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchData, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleFilter = (category) => {
    setSelectedCategory(category);
    if (category === "Tất cả") {
      setFilteredNews(news);
    } else {
      const filtered = news.filter((item) => item.category === category);
      setFilteredNews(filtered);
    }
  };

  const getTagColor = (tag) => {
    switch(tag.toUpperCase()) {
      case 'HOT': return '#ff3333';
      case 'NEW': return '#00cc66';
      case 'TRENDING': return '#ff9900';
      default: return '#333';
    }
  };

  return (
    <div className="news-container">
      
      <style>{`
        .news-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          background-color: #f9f9f9;
        }
        .news-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 3px solid #ff4d4d;
          padding-bottom: 15px;
          margin-bottom: 25px;
        }
        .news-header h2 {
          font-size: 26px;
          margin: 0;
          color: #111;
          text-transform: uppercase;
          font-weight: 800;
        }
        .news-subtitle {
          margin: 5px 0 0 0;
          color: #666;
          font-size: 14px;
        }
        .news-clock {
          background-color: #222;
          color: #fff;
          padding: 8px 14px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: bold;
        }
        
        .news-categories {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }
        .cat-btn {
          background-color: #f0f2f5;
          color: #333 !important;
          border: 1px solid #ddd;
          padding: 10px 20px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.2s ease;
        }
        .cat-btn:hover {
          background-color: #e4e6eb;
          color: #000 !important;
        }
        .cat-btn.active {
          background-color: #ff4d4d !important;
          color: #fff !important;
          border-color: #ff4d4d;
          box-shadow: 0 4px 12px rgba(255, 77, 77, 0.35);
        }

        .news-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 25px;
          margin-bottom: 40px;
        }
        .news-item {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s;
        }
        .news-item:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.12);
        }
        .image-box {
          position: relative;
          height: 180px;
          overflow: hidden;
        }
        .image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .news-item:hover .image-box img {
          transform: scale(1.06);
        }
        .overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%);
        }
        .tag {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 4px 10px;
          color: #fff;
          font-weight: bold;
          font-size: 11px;
          border-radius: 4px;
          text-transform: uppercase;
        }
        .tag-live-anim {
          animation: pulse-live 1.5s infinite;
        }
        @keyframes pulse-live {
          0% { opacity: 1; }
          50% { opacity: 0.6; }
          100% { opacity: 1; }
        }
        .content {
          padding: 15px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .category-label {
          font-size: 11px;
          color: #ff4d4d;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .content h3 {
          margin: 5px 0 10px 0;
          font-size: 16px;
          line-height: 1.4;
          color: #111;
          font-weight: 700;
        }
        .content p {
          color: #666;
          font-size: 13px;
          line-height: 1.5;
          margin: 0 0 15px 0;
          flex-grow: 1;
        }
        .btn-readmore {
          font-size: 13px;
          font-weight: bold;
          color: #ff4d4d;
          transition: transform 0.2s;
        }
        .news-item:hover .btn-readmore {
          transform: translateX(4px);
        }
        .loading-box, .no-news {
          text-align: center;
          padding: 40px;
          font-size: 15px;
          color: #666;
          background: #fff;
          border-radius: 8px;
        }
        
        @media (max-width: 768px) {
          .news-header { flex-direction: column; align-items: flex-start; gap: 10px; }
          .news-clock { align-self: flex-end; }
        }

        /* KHỐI ĐÁNH GIÁ/NHẬN ĐỊNH CỦA HLV */
        .editorial-section {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 25px;
          margin-top: 10px;
          margin-bottom: 25px;
        }
        @media (max-width: 768px) {
          .editorial-section { grid-template-columns: 1fr; }
        }
        .editorial-card {
          background: #fff;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
        }
        .editorial-card h4 {
          margin: 0 0 20px 0;
          font-size: 16px;
          color: #111;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          border-bottom: 2px solid #eee;
          padding-bottom: 8px;
        }
        .coach-review-item {
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px dashed #f0f0f0;
        }
        .coach-review-item:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }
        .player-info {
          font-size: 14px;
          font-weight: bold;
          color: #ff4d4d;
          margin-bottom: 6px;
        }
        .review-text {
          margin: 0 0 8px 0;
          font-size: 13.5px;
          line-height: 1.6;
          color: #444;
          font-style: italic;
        }
        .coach-name {
          font-size: 12px;
          color: #777;
          font-weight: 600;
          text-align: right;
        }
        
        .quote-box {
          background-color: #222;
          background-size: cover;
          background-position: center;
          color: #fff;
          padding: 25px;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .quote-box::before {
          content: "“";
          position: absolute;
          font-size: 140px;
          color: rgba(255,255,255,0.06);
          top: -20px;
          left: 10px;
          font-family: Georgia, serif;
        }
        .quote-text {
          font-size: 15px;
          font-style: italic;
          line-height: 1.5;
          margin-bottom: 10px;
          position: relative;
          z-index: 1;
          color: #eee;
        }
        .quote-author {
          font-size: 12px;
          font-weight: 700;
          color: #ff4d4d;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .system-footer-note {
          text-align: center;
          padding: 20px 10px;
          border-top: 1px solid #e0e0e0;
          color: #888;
          font-size: 12px;
          font-weight: 500;
        }
      `}</style>

      {/* HEADER SECTION */}
      <div className="news-header">
        <div>
          <h2>🔥 Tin Tức Bóng Đá Phong Trào</h2>
          <p className="news-subtitle">Cập nhật nhanh chóng không khí các sân phủi và giải đấu địa phương</p>
        </div>
        <span className="news-clock">🕒 {time}</span>
      </div>

      {/* FILTER BUTTONS */}
      <div className="news-categories">
        {["Tất cả", "Giải Sân 5", "Giải Vô Địch Phường", "Giải Trẻ"].map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => handleFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MAIN NEWS GRID */}
      {loading ? (
        <div className="loading-box">Đang tải tin tức mới nhất...</div>
      ) : (
        <div className="news-grid">
          {filteredNews.length > 0 ? (
            filteredNews.map((n) => (
              <Link key={n.id} to={n.link} className="news-item">
                <div className="image-box">
                  <img src={n.image} alt={n.title} loading="lazy" />
                  <div className="overlay"></div>
                  <span 
                    className={`tag ${n.tag === 'LIVE' ? 'tag-live-anim' : ''}`}
                    style={{ backgroundColor: getTagColor(n.tag) }}
                  >
                    {n.tag}
                  </span>
                </div>

                <div className="content">
                  <span className="category-label">{n.category}</span>
                  <h3>{n.title}</h3>
                  <p>{n.desc}</p>
                  <span className="btn-readmore">Xem ngay →</span>
                </div>
              </Link>
            ))
          ) : (
            <p className="no-news">Không có tin tức nào thuộc giải đấu này.</p>
          )}
        </div>
      )}

      {/* KHỐI NHẬN ĐỊNH CỦA CÁC HLV & Ô CHÂM NGÔN CÓ THỂ THÊM ẢNH NỀN */}
      <div className="editorial-section">
        
        {/* Khối Nhận định chi tiết bên trái */}
        <div className="editorial-card">
          <h4>📣 Góc Chiến Thuật: Huấn Luyện Viên Nói Gì Về Cầu Thủ?</h4>
          
          <div className="coach-review-item">
            <div className="player-info">⚽ Tiền đạo Tuấn "Nesta" (FC Quyết Thắng)</div>
            <p className="review-text">
              "Tuấn có một nhãn quan chiến thuật rất dị biệt ở sân 5. Khả năng tì đè và làm tường bằng chân trái của cậu ấy giúp hệ thống vận hành trơn tru hơn hẳn. Trận chung kết tới, nếu Tuấn bị phong tỏa, chúng tôi sẽ phải thay đổi toàn bộ phương án tiếp cận khung thành."
            </p>
            <div className="coach-name">— HLV Nguyễn Văn Hùng (FC Quyết Thắng)</div>
          </div>

          <div className="coach-review-item">
            <div className="player-info">🧤 Thủ môn Minh "Nhện" (FC Thống Nhất)</div>
            <p className="review-text">
              "Trong bóng đá phủi, một thủ môn chơi chân tốt bằng một nửa đội hình. Minh không chỉ phản xạ xuất thần trên vạch vôi mà khả năng phất bóng phản công nhanh của cậu ấy đạt độ chính xác cực cao. Cậu ấy chính là điểm tựa tinh thần lớn nhất của toàn đội lúc này."
            </p>
            <div className="coach-name">— HLV Trần Tiến Tiến (FC Thống Nhất)</div>
          </div>

          <div className="coach-review-item">
            <div className="player-info">⚡ Tiền vệ trẻ Đức Hoàng (U21 Sinh Viên Phân Hiệu)</div>
            <p className="review-text">
              "Đức Hoàng có nền tảng thể lực sung mãn và lối đá pressing không biết mệt mỏi. Điểm yếu duy nhất của cậu ấy là đôi khi còn quá nóng nảy trong các pha tranh chấp quyết định. Chỉ cần cải thiện được cái đầu lạnh, cậu ấy sẽ là tiền vệ đánh chặn hay nhất giải trẻ năm nay."
            </p>
            <div className="coach-name">— HLV Lê Minh Đức (Tuyển U21 Phân Hiệu)</div>
          </div>

        </div>

        {/* Ô CHÂM NGÔN BÊN PHẢI (BẠN THAY ĐỔI ĐƯỜNG DẪN ẢNH TẠI ĐÂY) */}
        <div 
          className="quote-box" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.09)), url('/pep.jpg')` 
          }}
        >
          <div className="quote-text">
            "Không có ngôi sao nào lớn hơn đội bóng. Sự tỏa sáng của cá nhân chỉ là kết quả từ tính kỷ luật và những bước chạy không mệt mỏi của cả tập thể."
          </div>
          <div className="quote-author">— Triết lý các HLV Sân Phủi</div>
        </div>

      </div>

      {/* CHÂN TRANG HỆ THỐNG */}
      <div className="system-footer-note">
        © 2026 Hệ Thống Quản Lý Giải Đấu Phong Trào Toàn Diện • Dữ liệu số hóa thời gian thực
      </div>

    </div>
  );
}