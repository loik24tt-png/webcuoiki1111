import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function GiaiDau() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // 1. CHUYỂN TOURNAMENT TYPE THÀNH STATE (Ưu tiên lấy từ URL trước, nếu không có mặc định là 'truong')
  const [tournamentType, setTournamentType] = useState(
    searchParams.get("type") || "truong"
  );

  const [formData, setFormData] = useState({
    teamName: "",
    representative: "",
    phone: "",
    memberCount: "7",
    repIdentityCard: "",
    repBirthDate: "",
  });

  const [members, setMembers] = useState(
    Array.from({ length: 7 }, () => ({ name: "", shirtNumber: "" }))
  );

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [momoCode, setMomoCode] = useState("");
  const registrationFee = 500000;
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

  useEffect(() => {
    const updateLoginState = () => {
      const token = localStorage.getItem("football_token");
      const currentUser = localStorage.getItem("football_current_user");
      setIsLoggedIn(Boolean(token && currentUser));
    };

    updateLoginState();
    window.addEventListener("storage", updateLoginState);
    return () => window.removeEventListener("storage", updateLoginState);
  }, []);

  // Cập nhật lại state nếu URL bỗng nhiên thay đổi bên ngoài
  useEffect(() => {
    const typeFromUrl = searchParams.get("type");
    if (typeFromUrl) {
      setTournamentType(typeFromUrl);
    }
  }, [searchParams]);

  const handleMemberCountChange = (e) => {
    const count = parseInt(e.target.value) || 0;
    setFormData({ ...formData, memberCount: e.target.value });

    if (count >= 6 && count <= 10) {
      setMembers((prevMembers) => {
        if (count > prevMembers.length) {
          const extra = Array.from({ length: count - prevMembers.length }, () => ({
            name: "",
            shirtNumber: "",
          }));
          return [...prevMembers, ...extra];
        } else {
          return prevMembers.slice(0, count);
        }
      });
    }
  };

  const handleMemberInputChange = (index, field, value) => {
    const updatedMembers = [...members];
    updatedMembers[index][field] = value;
    setMembers(updatedMembers);
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    } else {
      setLogoFile(null);
      setLogoPreview(null);
    }
  };

  const uploadLogoFile = async () => {
    if (!logoFile) return null;
    const formData = new FormData();
    formData.append("logo", logoFile);

    const response = await fetch(`${API_URL}/upload-team-logo`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || "Lỗi upload logo");
    }

    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (!isLoggedIn) {
      setError("❌ Vui lòng đăng nhập tài khoản trước khi đăng ký giải đấu.");
      setIsLoading(false);
      return;
    }

    try {
      const validMembers = members.filter(m => m.name && m.shirtNumber);

      if (validMembers.length === 0) {
        throw new Error("Vui lòng nhập ít nhất 1 cầu thủ");
      }

      if (paymentMethod === 'momo' && momoCode.trim().length === 0) {
        throw new Error('Vui lòng nhập mã giao dịch MoMo khi chọn phương thức thanh toán MoMo.');
      }

      const payload = {
        tournament_type: tournamentType, // Giá trị động theo lựa chọn người dùng
        team_name: formData.teamName,
        representative: formData.representative,
        phone: formData.phone,
        member_count: parseInt(formData.memberCount),
        rep_identity_card: formData.repIdentityCard || null,
        rep_birth_date: formData.repBirthDate || null,
        players: validMembers.map(m => ({
          name: m.name,
          shirtNumber: parseInt(m.shirtNumber)
        })),
        payment_method: paymentMethod,
        payment_code: paymentMethod === 'momo' ? momoCode.trim() : null,
        registration_fee: registrationFee
      };

      if (logoFile) {
        const logoUrl = await uploadLogoFile();
        payload.logo_url = logoUrl;
      }

      const response = await fetch(`${API_URL}/tournament-registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Lỗi khi nộp đơn");
      }

      const data = await response.json();
      console.log("Registration submitted:", data);
      setSubmitSuccess(true);
      setIsSubmitted(true);
      setLogoFile(null);
      // keep preview visible after submit để hiển thị lại nếu cần
    } catch (err) {
      console.error(err);
      setError(err.message || "Lỗi khi nộp đơn. Vui lòng thử lại.");
      setSubmitSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewRules = () => {
    navigate("/dieulelenggiaidau");
  };

  // ==========================================================================
  // GIAO DIỆN 1: KHI ĐÃ GỬI ĐƠN ĐĂNG KÝ THÀNH CÔNG (ĐƠN CHỜ DUYỆT)
  // ==========================================================================
  if (isSubmitted && submitSuccess) {
    return (
      <div style={styles.cardContainer}>
        <style>{customScrollAndAnimationCSS}</style>
        
        <div style={styles.successIconBox}>
          <span style={styles.successIcon} className="pulse-icon">⏳</span>
        </div>
        
        <h2 style={styles.successTitle}>Đơn đang chờ duyệt</h2>
        <p style={styles.successDesc}>
          Hệ thống đã ghi nhận thông tin đăng ký của đội   <strong style={{ color: '#059669' }}>{formData.teamName}</strong>. 
          Ban tổ chức sẽ kiểm tra danh sách cầu thủ và liên hệ lại qua số điện thoại <strong style={{ color: '#0f172a' }}>{formData.phone}</strong> trong thời gian sớm nhất.
        </p>

        <div style={styles.reviewBox}>
          <div style={styles.reviewTitle}>📋 Tóm tắt nội dung đăng ký</div>
          <div style={styles.reviewItem}>
            <span style={styles.reviewLabel}>Loại giải:</span> 
            <span style={styles.reviewValue}>{tournamentType === 'trường' ? '🏆Bóng Đá Sinh Viên ' : tournamentType === 'phuong' ? '🏅 Bóng Đá Phường Vô Địch Mở Rộng' : 'Khác'}</span>
          </div>
          <div style={styles.reviewItem}>
            <span style={styles.reviewLabel}>Đội trưởng đại diện:</span> 
            <span style={styles.reviewValue}>{formData.representative}</span>
          </div>
          <div style={styles.reviewItem}>
            <span style={styles.reviewLabel}>Tổng số cầu thủ:</span> 
            <span style={styles.reviewValue}>{formData.memberCount} thành viên</span>
          </div>
          <div style={styles.reviewItem}>
            <span style={styles.reviewLabel}>Phí đăng ký:</span>
            <span style={styles.reviewValue}>{registrationFee.toLocaleString('vi-VN')} VNĐ</span>
          </div>
          <div style={styles.reviewItem}>
            <span style={styles.reviewLabel}>Phương thức thanh toán:</span>
            <span style={styles.reviewValue}>{paymentMethod === 'momo' ? `MoMo - ${momoCode || 'chưa nhập mã'}` : 'Thanh toán khi BTC liên hệ'}</span>
          </div>
          
          <div style={styles.reviewDivider}></div>
          
          <div>
            <span style={{ ...styles.reviewLabel, display: 'block', marginBottom: '0.75rem' }}>
              🏃‍♂️ Danh sách cầu thủ đăng ký dự kiến:
            </span>
            <div style={styles.gridReview} className="custom-scrollbar">
              {members.map((m, idx) => (
                m.name && (
                  <div key={idx} style={styles.miniMemberCard}>
                    <span style={styles.miniMemberIndex}>#{idx + 1}</span>
                    <span style={styles.miniMemberName}>{m.name}</span>
                    <span style={styles.miniMemberBadge}>{m.shirtNumber}</span>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button onClick={() => setIsSubmitted(false)} style={styles.btnLinkBack}>
            ⬅ Trở lại chỉnh sửa thông tin đơn
          </button>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div style={styles.cardContainer}>
        <style>{customScrollAndAnimationCSS}</style>
        <div style={styles.loginPromptBox}>
          <h2 style={styles.formTitle}>Bạn cần đăng nhập để đăng ký giải đấu</h2>
          <p style={styles.loginPromptText}>
            Trước khi nộp đơn tham gia giải đấu, vui lòng đăng nhập tài khoản để hệ thống ghi nhận thông tin đội bóng.
          </p>
          <button
            type="button"
            style={styles.btnLoginPrompt}
            onClick={() => navigate("/dangnhap")}
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // GIAO DIỆN 2: FORM ĐIỀN THÔNG TIN ĐĂNG KÝ BAN ĐẦU
  // ==========================================================================
  return (
    <div style={styles.cardContainer}>
      <style>{customScrollAndAnimationCSS}</style>

      <div style={styles.formHeader}>
        <h2 style={styles.formTitle}>Đăng ký tham gia giải đấu</h2>
        <p style={styles.formSubtitle}>Chọn cấp độ giải đấu, điền chính xác thông tin đội bóng để Ban tổ chức xét duyệt dữ liệu</p>
      </div>

      {error && (
        <div style={styles.errorBox}>
          <span style={styles.errorIcon}>❌</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.mainForm}>
        
        {/* 2. THÀNH PHẦN MỚI: BỘ NÚT CHỌN CẤP ĐỘ GIẢI ĐẤU (TABS) */}
        <div style={styles.formGroup}>
          <label style={styles.formLabel}>
            Cấp độ giải đấu đăng ký <span style={styles.requiredStar}>*</span>
          </label>
          <div style={styles.toggleContainer}>
            <button
              type="button"
              style={{
                ...styles.toggleBtn,
                ...(tournamentType === "truong" ? styles.toggleBtnActive : {}),
              }}
              onClick={() => setTournamentType("truong")}
            >
              🏆 GIẢI BÓNG ĐÁ SINH VIÊN UDCK KON TUM
            </button>
            <button
              type="button"
              style={{
                ...styles.toggleBtn,
                ...(tournamentType === "phuong" ? styles.toggleBtnActive : {}),
              }}
              onClick={() => setTournamentType("phuong")}
            >
              🏅 GIẢI BÓNG ĐÁ PHƯỜNG KON TUM MỞ RỘNG
            </button>
          </div>
        </div>

        {/* Tên Đội bóng */}
        <div style={styles.formGroup}>
          <label style={styles.formLabel}>
            Tên đội bóng <span style={styles.requiredStar}>*</span>
          </label>
          <input 
            type="text" required placeholder="VD: Kon Tum FC, UDCK Warrior,..." style={styles.formInput}
            value={formData.teamName}
            onChange={(e) => setFormData({...formData, teamName: e.target.value})}
          />
        </div>

        {/* Thông tin Người đại diện & Số điện thoại */}
        <div style={styles.gridTwoCols}>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>
              Đại diện (Đội trưởng) <span style={styles.requiredStar}>*</span>
            </label>
            <input 
              type="text" required placeholder="Họ và tên người liên hệ" style={styles.formInput}
              value={formData.representative}
              onChange={(e) => setFormData({...formData, representative: e.target.value})}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>
              Số điện thoại liên hệ <span style={styles.requiredStar}>*</span>
            </label>
            <input 
              type="tel" required placeholder="09xxxxxxxx" style={styles.formInput}
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.formLabel}>Logo đội bóng (ảnh từ máy tính)</label>
          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
            onChange={handleLogoChange}
            style={styles.formInput}
          />
          {logoPreview && (
            <div style={{ marginTop: '0.75rem' }}>
              <div style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Xem trước logo:</div>
              <img
                src={logoPreview}
                alt="Logo đội bóng"
                style={{ maxWidth: '180px', maxHeight: '180px', borderRadius: '12px', border: '1px solid #e2e8f0' }}
              />
            </div>
          )}
        </div>

        <div style={styles.paymentSection}>
          <label style={styles.formLabel}>Phí đăng ký giải đấu</label>
          <div style={styles.feeBox}>
            <span style={styles.feeAmount}>{registrationFee.toLocaleString('vi-VN')} VNĐ</span>
            <p style={styles.feeNote}>Phí cố định cho mỗi đội khi nộp đơn đăng ký.</p>
          </div>

          <div style={styles.toggleContainer}>
            <button
              type="button"
              style={{
                ...styles.toggleBtn,
                ...(paymentMethod === "cash" ? styles.toggleBtnActive : {}),
              }}
              onClick={() => setPaymentMethod("cash")}
            >
              💵 Thanh toán sau khi BTC liên hệ
            </button>
            <button
              type="button"
              style={{
                ...styles.toggleBtn,
                ...(paymentMethod === "momo" ? styles.toggleBtnActive : {}),
              }}
              onClick={() => setPaymentMethod("momo")}
            >
               Thanh toán bằng MoMo
            </button>
          </div>

          {paymentMethod === 'momo' && (
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>
                Mã giao dịch MoMo <span style={styles.requiredStar}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Nhập mã giao dịch MoMo"
                style={styles.formInput}
                value={momoCode}
                onChange={(e) => setMomoCode(e.target.value)}
              />
              <p style={styles.hintText}>Nhập mã giao dịch MoMo để BTC đối soát và xác nhận thanh toán nhanh.</p>
            </div>
          )}
        </div>

        {/* Số lượng cầu thủ */}
        <div style={styles.formGroup}>
          <label style={styles.formLabel}>
            Số lượng cầu thủ đăng ký <span style={styles.hintText}>(Hệ thống tự tạo dòng từ 6 - 10 người)</span> <span style={styles.requiredStar}>*</span>
          </label>
          <input 
            type="number" min="6" max="10" required style={styles.formInput}
            value={formData.memberCount}
            onChange={handleMemberCountChange}
          />
        </div>

        {/* DANH SÁCH THÀNH VIÊN ĐỘNG */}
        <div style={styles.dynamicListArea}>
          <h3 style={styles.listTitle}>
            🏃‍♂️ Danh sách cầu thủ đăng ký chi tiết
          </h3>
          
          <div style={styles.scrollContainer} className="custom-scrollbar">
            {members.map((member, index) => (
              <div key={index} style={styles.memberInputRow}>
                <span style={styles.memberIndex}>#{index + 1}</span>
                
                <div style={{ flex: 1 }}>
                  <input 
                    type="text" required placeholder="Họ và tên cầu thủ" style={styles.formInputCompact}
                    value={member.name}
                    onChange={(e) => handleMemberInputChange(index, "name", e.target.value)}
                  />
                </div>

                <div style={{ width: '100px' }}>
                  <input 
                    type="number" min="1" max="99" required placeholder="Số áo" style={styles.formInputCompactCenter}
                    value={member.shirtNumber}
                    onChange={(e) => handleMemberInputChange(index, "shirtNumber", e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nút gửi đơn */}
        <button type="submit" style={styles.btnSubmitForm} className="btn-primary-glow" disabled={isLoading}>
          {isLoading ? "🔄 Đang xử lý..." : `Nộp đơn đăng ký giải ${tournamentType === 'truong' ? 'Cấp Trường' : 'Cấp Phường'}`}
        </button>
      </form>

      <div style={styles.formFooter}>
        <p style={styles.footerNote}>Vui lòng xác thực kỹ điều lệ trước khi gửi thông tin lên hệ thống</p>
        <button onClick={handleViewRules} style={styles.btnLinkRules}>
          Xem Điều Lệ Giải đấu 📜
        </button>
      </div>
    </div>
  );
}

// ==========================================================================
// HỆ THỐNG PHONG CÁCH STYLE CAO CẤP (PREMIUM UI DESIGN SYSTEM)
// ==========================================================================
const styles = {
  cardContainer: {
    maxWidth: '760px',
    margin: '3rem auto',
    padding: '3rem 2.5rem',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.05), 0 10px 10px -5px rgba(15, 23, 42, 0.03)',
    border: '1px solid #e2e8f0',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: 'border-box'
  },
  formHeader: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  formTitle: {
    fontSize: '1.85rem',
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: '-0.03em',
    margin: '0 0 0.6rem 0',
  },
  formSubtitle: {
    fontSize: '0.95rem',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.6',
    maxWidth: '540px',
    margin: '0 auto'
  },
  loginPromptBox: {
    textAlign: 'center',
    padding: '3rem',
    borderRadius: '20px',
    border: '1px dashed #cbd5e1',
    backgroundColor: '#f8fafc',
  },
  loginPromptText: {
    color: '#475569',
    fontSize: '1rem',
    lineHeight: '1.8',
    margin: '1.2rem 0 2rem',
  },
  btnLoginPrompt: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.95rem 1.75rem',
    backgroundColor: '#0f766e',
    color: '#ffffff',
    borderRadius: '999px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 700,
    boxShadow: '0 14px 30px -15px rgba(15, 118, 110, 0.4)',
    transition: 'transform 0.2s ease, background-color 0.2s ease',
  },
  // Đã thêm: CSS phong cách cho Bộ nút Switch Trường / Phường
  toggleContainer: {
    display: 'flex',
    backgroundColor: '#f1f5f9',
    padding: '6px',
    borderRadius: '14px',
    gap: '4px',
    marginTop: '0.25rem',
  },
  toggleBtn: {
    flex: 1,
    padding: '0.85rem 1rem',
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#64748b',
    background: 'none',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  toggleBtnActive: {
    backgroundColor: '#ffffff',
    color: '#059669', // Màu Xanh lá thể thao
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
  },
  paymentSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    padding: '1rem',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '16px',
  },
  feeBox: {
    padding: '0.95rem 1rem',
    borderRadius: '14px',
    backgroundColor: '#ffffff',
    border: '1px solid #d1d5db',
  },
  feeAmount: {
    display: 'block',
    fontSize: '1.15rem',
    fontWeight: '800',
    color: '#0f172a',
  },
  feeNote: {
    margin: '0.35rem 0 0',
    fontSize: '0.85rem',
    color: '#64748b',
    lineHeight: '1.5',
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backgroundColor: '#fee2e2',
    border: '1px solid #fca5a5',
    borderRadius: '12px',
    padding: '1rem',
    marginBottom: '1.5rem',
    color: '#dc2626',
    fontSize: '0.9rem',
  },
  errorIcon: {
    fontSize: '1.25rem',
  },
  mainForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  formLabel: {
    fontSize: '0.9rem',
    fontWeight: '700',
    color: '#1e293b',
  },
  hintText: {
    fontSize: '0.8rem',
    fontWeight: '400',
    color: '#94a3b8',
    marginLeft: '2px'
  },
  requiredStar: {
    color: '#ef4444',
  },
  formInput: {
    width: '100%',
    padding: '0.85rem 1.1rem',
    fontSize: '0.95rem',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    backgroundColor: '#ffffff',
    color: '#0f172a'
  },
  gridTwoCols: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.5rem',
  },
  dynamicListArea: {
    padding: '1.5rem',
    backgroundColor: '#f8fafc',
    borderRadius: '16px',
    border: '1px solid #e2e8f0',
  },
  listTitle: {
    fontSize: '1rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 1.25rem 0',
  },
  scrollContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    maxHeight: '340px',
    overflowY: 'auto',
    paddingRight: '8px',
  },
  memberInputRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    backgroundColor: '#ffffff',
    padding: '0.75rem 1rem',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.02)',
  },
  memberIndex: {
    width: '32px',
    fontSize: '0.9rem',
    fontWeight: '800',
    color: '#94a3b8',
    textAlign: 'center',
  },
  formInputCompact: {
    width: '100%',
    padding: '0.65rem 0.9rem',
    fontSize: '0.9rem',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'all 0.15s ease',
  },
  formInputCompactCenter: {
    width: '100%',
    padding: '0.65rem 0.5rem',
    fontSize: '0.9rem',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box',
    textAlign: 'center',
    fontWeight: '700',
    transition: 'all 0.15s ease',
  },
  btnSubmitForm: {
    width: '100%',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    fontSize: '1rem',
    fontWeight: '700',
    padding: '1.1rem',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    marginTop: '0.5rem',
  },
  formFooter: {
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid #f1f5f9',
    textAlign: 'center',
  },
  footerNote: {
    fontSize: '0.825rem',
    color: '#94a3b8',
    margin: '0 0 0.5rem 0',
  },
  btnLinkRules: {
    background: 'none',
    border: 'none',
    color: '#059669',
    fontSize: '0.95rem',
    fontWeight: '800',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'color 0.15s ease'
  },
  successIconBox: {
    width: '80px',
    height: '80px',
    backgroundColor: '#fef3c7',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem auto',
    boxShadow: '0 10px 15px -3px rgba(245, 158, 11, 0.1)'
  },
  successIcon: {
    fontSize: '2.5rem',
  },
  successTitle: {
    fontSize: '1.6rem',
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
    margin: '0 0 0.75rem 0',
  },
  successDesc: {
    fontSize: '0.975rem',
    color: '#475569',
    lineHeight: '1.7',
    textAlign: 'center',
    margin: '0 0 2rem 0',
  },
  reviewBox: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '16px',
    padding: '1.5rem',
    textAlign: 'left',
    marginBottom: '2rem',
  },
  reviewTitle: {
    fontSize: '0.95rem',
    fontWeight: '800',
    color: '#0f172a',
    textTransform: 'uppercase',
    letterSpacing: '0.02em',
    marginBottom: '1rem'
  },
  reviewItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
    padding: '0.5rem 0',
  },
  reviewLabel: {
    color: '#64748b',
    fontWeight: '500'
  },
  reviewValue: {
    color: '#0f172a',
    fontWeight: '700'
  },
  reviewDivider: {
    height: '1px',
    backgroundColor: '#e2e8f0',
    margin: '1rem 0'
  },
  gridReview: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '0.6rem',
    maxHeight: '180px',
    overflowY: 'auto',
    paddingRight: '6px',
  },
  miniMemberCard: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '0.6rem 0.8rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
  },
  miniMemberIndex: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#94a3b8',
    marginRight: '0.5rem'
  },
  miniMemberName: {
    flex: 1,
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#334155',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  miniMemberBadge: {
    fontSize: '0.75rem',
    fontWeight: '800',
    backgroundColor: '#f1f5f9',
    color: '#475569',
    padding: '2px 6px',
    borderRadius: '4px',
    minWidth: '20px',
    textAlign: 'center'
  },
  btnLinkBack: {
    background: 'none',
    border: 'none',
    color: '#64748b',
    fontSize: '0.9rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'color 0.15s ease'
  }
};

const customScrollAndAnimationCSS = `
  input:focus {
    border-color: #059669 !important;
    box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.12) !important;
  }
  
  .btn-primary-glow:hover {
    background-color: #059669 !important;
    box-shadow: 0 10px 20px -3px rgba(5, 150, 105, 0.25) !important;
    transform: translateY(-1.5px);
  }
  .btn-primary-glow:active {
    transform: translateY(0px);
  }
  
  button:hover {
    opacity: 0.95;
  }

  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 10px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }

  @keyframes softPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.08); opacity: 0.9; }
  }
  .pulse-icon {
    display: inline-block;
    animation: softPulse 2s infinite ease-in-out;
  }
`;  