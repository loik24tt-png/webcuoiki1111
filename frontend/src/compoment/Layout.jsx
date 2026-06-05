import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout({ user, setUser }) {
  return (
    <>
      {/* KHỐI CHỨA CSS TOÀN CỤC VÀ HIỆU ỨNG (ANIMATION & RESPONSIVE) */}
      <style>{premiumGlobalCSS}</style>

      <header style={styles.appHeader}>
        <div style={styles.headerTop}>
          <div style={styles.brand}>
            {/* KHỐI LOGO HỆ THỐNG CHỨA ẢNH CỦA BẠN */}
            <div style={styles.brandLogo} className="brand-logo-animation">
              <img 
                src="/logoweb.jpg" // Đường dẫn đến ảnh logo của bạn trong thư mục public/logos/
                alt="Logo Hệ Thống" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  borderRadius: '12px' // Bo góc nhẹ cho ảnh logo vừa vặn, mềm mại
                }}
                // Dự phòng nếu chưa kịp bỏ ảnh vào thư mục public, hệ thống sẽ hiện tạm icon quả bóng để không lỗi giao diện
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.innerHTML = '<span style="font-size: 2.3rem;"></span>';
                }}
              />
            </div>
            <div>
              <p style={styles.brandName}>HỆ THỐNG QUẢN LÝ GIẢI BÓNG ĐÁ PHONG TRÀO KON TUM</p>
              <p style={styles.brandSubtitle}>Tìm kiếm giải đấu, lịch thi đấu và tin tức ngay trên cùng một nền tảng.</p>
            </div>
          </div>

          <div style={styles.headerActions}>
            {/* Vị trí dự phòng cho các nút bấm hành động bổ sung nếu cần */}
          </div>
        </div>

        <Navbar user={user} setUser={setUser} />
      </header>

      <main style={styles.mainContent} className="main-responsive">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

// ==========================================================================
// HỆ THỐNG PHONG CÁCH STYLE CAO CẤP (CSS IN JS SYSTEM)
// ==========================================================================
const styles = {
  appHeader: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    boxShadow: '0 4px 6px -1px rgba(15, 23, 42, 0.02), 0 2px 4px -1px rgba(15, 23, 42, 0.01)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  headerTop: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '1.25rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '2rem',
    boxSizing: 'border-box',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
  },
  brandLogo: {
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '16px',
    // Tạo đổ bóng nhẹ phía dưới chân logo giúp ảnh nổi bật trên nền trắng
    boxShadow: '0 8px 16px -3px rgba(15, 23, 42, 0.08)',
    backgroundColor: 'transparent', // Giữ nền trong suốt cho logo của bạn
  },
  brandName: {
    fontSize: '1.15rem',
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: '-0.02em',
    textTransform: 'uppercase',
    margin: '0 0 0.25rem 0',
  },
  brandSubtitle: {
    fontSize: '0.875rem',
    color: '#64748b',
    lineHeight: '1.4',
    maxWidth: '500px',
    margin: 0,
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  mainContent: {
    maxWidth: '1200px',
    margin: '2.5rem auto',
    padding: '0 2rem',
    minHeight: 'calc(100vh - 280px)', // Giữ chân Footer luôn ở đáy trang
    boxSizing: 'border-box',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
};

// ==========================================================================
// CSS DỰ PHÒNG HOVER/ANIMATION/RESPONSIVE (GLOBAL EFFECTS)
// ==========================================================================
const premiumGlobalCSS = `
  /* Reset body cơ bản đồng bộ hệ thống */
  body {
    background-color: #f8fafc !important;
    margin: 0;
    padding: 0;
  }

  /* Hiệu ứng logo tự động nâng lên hạ xuống nhẹ nhàng cực kỳ chuyên nghiệp */
  @keyframes floatBall {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
  .brand-logo-animation {
    animation: floatBall 3s ease-in-out infinite;
  }

  /* Tối ưu responsive trên giao diện Tablet & Mobile di động */
  @media (max-width: 768px) {
    header > div {
      flex-direction: column !important;
      align-items: flex-start !important;
      padding: 1.25rem 1.5rem !important;
      gap: 1rem !important;
    }
    
    .brand-logo-animation {
      width: 50px !important;
      height: 50px !important;
      border-radius: 12px !important;
    }

    p {
      font-size: 0.95rem !important;
    }

    .main-responsive {
      margin: 1.5rem auto !important;
      padding: 0 1.25rem !important;
    }
  }
`;