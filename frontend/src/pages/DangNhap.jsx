import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DangNhap({ setUser }) {
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL || "http://localhost:3001";

  // =========================
  // STATES
  // =========================
  const [isRegister, setIsRegister] = useState(false);
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [confirmP, setConfirmP] = useState("");
  const [fullName, setFullName] = useState("");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // =========================
  // CHECK LOGIN
  // =========================
  useEffect(() => {
    const token = localStorage.getItem("football_token");
    const name = localStorage.getItem("football_current_user");

    if (token && name) {
      setCurrentUser(name);
      setUser(name);
    }
  }, [setUser]);

  // =========================
  // LOGIN
  // =========================
  const handleLogin = async () => {
    setMsg("");
    if (!u || !p) {
      setMsgType("error");
      return setMsg("⚠️ Vui lòng nhập tài khoản và mật khẩu");
    }

    try {
      setLoading(true);
      const username = u.trim();
      const password = p;
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        const text = await res.text();
        data = { message: text || res.statusText };
      }

      if (!res.ok) {
        throw new Error(data.message || res.statusText || "Đăng nhập thất bại");
      }

      const name = data.user.full_name || data.user.username;

      localStorage.setItem("football_token", data.token);
      localStorage.setItem("football_current_user", name);
      localStorage.setItem("football_role", data.user.role);

      setCurrentUser(name);
      setUser(name);
      setMsgType("success");
      setMsg("✅ Đăng nhập thành công");

      setTimeout(() => {
        if (data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/home");
        }
      }, 1000);
    } catch (err) {
      console.error("Login error:", err);
      setMsgType("error");
      setMsg("❌ " + (err.message || "Sai tài khoản hoặc mật khẩu"));
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REGISTER
  // =========================
  const handleRegister = async () => {
    setMsg("");
    if (!fullName || !u || !p || !confirmP) {
      setMsgType("error");
      return setMsg("⚠️ Vui lòng nhập đầy đủ thông tin");
    }
    if (p.length < 6) {
      setMsgType("error");
      return setMsg("⚠️ Mật khẩu tối thiểu 6 ký tự");
    }
    if (p !== confirmP) {
      setMsgType("error");
      return setMsg("❌ Mật khẩu xác nhận không khớp");
    }

    try {
      setLoading(true);
      const res = await fetch(API + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p, full_name: fullName }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Register failed");
      }

      setMsgType("success");
      setMsg("✅ Đăng ký thành công");
      setIsRegister(false);
      setP("");
      setConfirmP("");
      setFullName("");
    } catch (err) {
      console.error(err);
      setMsgType("error");
      if (err.message.includes("exists")) {
        setMsg("❌ Tài khoản đã tồn tại");
      } else {
        setMsg("❌ Không thể đăng ký");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("football_token");
    localStorage.removeItem("football_current_user");
    localStorage.removeItem("football_role");

    setCurrentUser(null);
    setUser(null);
    setMenuOpen(false);
    setMsgType("success");
    setMsg("✅ Đăng xuất thành công");

    setTimeout(() => {
      window.location.href = "/home";
    }, 1000);
  };

  // =========================
  // ENTER KEY
  // =========================
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (isRegister) {
        handleRegister();
      } else {
        handleLogin();
      }
    }
  };

  return (
    <div style={styles.loginPage}>
      <style>{customStyleAndAnimationCSS}</style>

      <div style={styles.loginBox}>
        <div style={styles.headerArea}>
          <div style={styles.logoBadge}>⚽</div>
          <h2 style={styles.title}>Bóng Đá Chuyên Nghiệp</h2>
          <p style={styles.subtitle}>Hệ thống quản lý giải đấu chuyên nghiệp</p>
        </div>

        {/* ========================= */}
        {/* ĐÃ ĐĂNG NHẬP (USER INFO) */}
        {/* ========================= */}
        {currentUser && (
          <div style={styles.loggedInfo}>
            <div style={styles.userSummary} onClick={() => setMenuOpen(!menuOpen)}>
              <span style={styles.userName}>👤 Chào, {currentUser}</span>
              <span style={styles.arrowIcon}>{menuOpen ? "▲" : "▼"}</span>
            </div>
            {menuOpen && (
              <button style={styles.logoutBtn} onClick={handleLogout}>
                Đăng xuất tài khoản
              </button>
            )}
          </div>
        )}

        {/* ========================= */}
        {/* THÔNG BÁO MESSAGE */}
        {/* ========================= */}
        {msg && (
          <div style={{
            ...styles.msgBox,
            ...(msgType === "success" ? styles.msgSuccess : styles.msgError)
          }}>
            {msg}
          </div>
        )}

        {/* ========================= */}
        {/* GIAO DIỆN ĐĂNG KÝ */}
        {/* ========================= */}
        {isRegister ? (
          <div style={styles.formContainer}>
            <div style={styles.inputBox}>
              <label style={styles.label}>Họ và tên</label>
              <input
                type="text"
                placeholder="Nhập họ và tên của bạn"
                style={styles.input}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <div style={styles.inputBox}>
              <label style={styles.label}>Tài khoản</label>
              <input
                type="text"
                placeholder="Nhập tên tài khoản đăng nhập"
                style={styles.input}
                value={u}
                onChange={(e) => setU(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <div style={styles.inputBox}>
              <label style={styles.label}>Mật khẩu</label>
              <input
                type="password"
                placeholder="Tối thiểu 6 ký tự"
                style={styles.input}
                value={p}
                onChange={(e) => setP(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <div style={styles.inputBox}>
              <label style={styles.label}>Xác nhận mật khẩu</label>
              <input
                type="password"
                placeholder="Nhập lại mật khẩu phía trên"
                style={styles.input}
                value={confirmP}
                onChange={(e) => setConfirmP(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <button
              style={styles.loginBtn}
              className="btn-primary-glow"
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? "🔄 Đang xử lý..." : "Đăng ký tài khoản"}
            </button>

            <div style={styles.divider}>
              <span style={styles.dividerText}>Hoặc</span>
            </div>

            <p style={styles.toggleFormText}>
              Bạn đã có tài khoản hệ thống?{" "}
              <span
                style={styles.linkText}
                onClick={() => {
                  setIsRegister(false);
                  setMsg("");
                }}
              >
                Đăng nhập ngay
              </span>
            </p>
          </div>
        ) : (
          /* ========================= */
          /* GIAO DIỆN ĐĂNG NHẬP */
          /* ========================= */
          <div style={styles.formContainer}>
            <div style={styles.inputBox}>
              <label style={styles.label}>Tài khoản</label>
              <input
                type="text"
                placeholder="Tên đăng nhập"
                style={styles.input}
                value={u}
                onChange={(e) => setU(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <div style={styles.inputBox}>
              <label style={styles.label}>Mật khẩu</label>
              <input
                type="password"
                placeholder="Nhập mật khẩu của bạn"
                style={styles.input}
                value={p}
                onChange={(e) => setP(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            <button
              style={styles.loginBtn}
              className="btn-primary-glow"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "🔄 Đang đăng nhập..." : "Đăng nhập hệ thống"}
            </button>

            <div style={styles.divider}>
              <span style={styles.dividerText}>Chưa có tài khoản?</span>
            </div>

            <button
              style={styles.createBtn}
              className="btn-secondary-outline"
              onClick={() => {
                setIsRegister(true);
                setMsg("");
              }}
            >
              🛠 Tạo tài khoản mới
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================================================
// HỆ THỐNG CSS TRỰC TIẾP (PREMIUM SPORTS UI SYSTEM)
// ==========================================================================
const styles = {
  loginPage: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    boxSizing: "border-box",
  },
  loginBox: {
    width: "100%",
    maxWidth: "460px",
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "3rem 2.5rem",
    boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 10px 10px -5px rgba(15, 23, 42, 0.04)",
    border: "1px solid #e2e8f0",
    boxSizing: "border-box",
  },
  headerArea: {
    textAlign: "center",
    marginBottom: "2rem",
  },
  logoBadge: {
    fontSize: "2.25rem",
    width: "56px",
    height: "56px",
    backgroundColor: "#ecfdf5",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem auto",
    boxShadow: "0 8px 16px -4px rgba(5, 150, 105, 0.15)",
  },
  title: {
    fontSize: "1.6rem",
    fontWeight: "900",
    color: "#0f172a",
    margin: "0 0 0.4rem 0",
    letterSpacing: "-0.03em",
  },
  subtitle: {
    fontSize: "0.9rem",
    color: "#64748b",
    margin: 0,
  },
  formContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  inputBox: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: "700",
    color: "#1e293b",
    paddingLeft: "2px",
  },
  input: {
    width: "100%",
    padding: "0.85rem 1.1rem",
    fontSize: "0.95rem",
    border: "1px solid #cbd5e1",
    borderRadius: "12px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f8fafc",
    color: "#0f172a",
    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  loginBtn: {
    width: "100%",
    backgroundColor: "#0f172a",
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: "700",
    padding: "1rem",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "0.5rem",
    transition: "all 0.2s ease",
  },
  loginHint: {
    marginTop: "0.75rem",
    fontSize: "0.85rem",
    color: "#334155",
    lineHeight: "1.5",
    textAlign: "center",
  },
  divider: {
    position: "relative",
    textAlign: "center",
    margin: "1rem 0",
    borderBottom: "1px solid #f1f5f9",
  },
  dividerText: {
    position: "absolute",
    top: "-10px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#ffffff",
    padding: "0 12px",
    fontSize: "0.8rem",
    color: "#94a3b8",
  },
  createBtn: {
    width: "100%",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    fontSize: "0.95rem",
    fontWeight: "700",
    padding: "0.9rem",
    border: "1px solid #cbd5e1",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.15s ease",
  },
  toggleFormText: {
    fontSize: "0.875rem",
    color: "#64748b",
    textAlign: "center",
    margin: "0.5rem 0 0 0",
  },
  linkText: {
    color: "#059669",
    fontWeight: "700",
    cursor: "pointer",
    textDecoration: "underline",
  },
  // KHỐI STYLE CHO MESSAGES
  msgBox: {
    padding: "0.85rem 1rem",
    borderRadius: "12px",
    fontSize: "0.9rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
    textAlign: "left",
    display: "flex",
    alignItems: "center",
  },
  msgSuccess: {
    backgroundColor: "#ecfdf5",
    color: "#047857",
    border: "1px solid #a7f3d0",
  },
  msgError: {
    backgroundColor: "#fef2f2",
    color: "#b91c1c",
    border: "1px solid #fecaca",
  },
  // KHỐI STYLE CHO USER ĐÃ LOGGED IN
  loggedInfo: {
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "0.75rem 1rem",
    marginBottom: "1.25rem",
  },
  userSummary: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
  },
  userName: {
    fontSize: "0.95rem",
    fontWeight: "700",
    color: "#334155",
  },
  arrowIcon: {
    fontSize: "0.75rem",
    color: "#94a3b8",
  },
  logoutBtn: {
    width: "100%",
    backgroundColor: "#fee2e2",
    color: "#dc2626",
    border: "1px solid #fca5a5",
    borderRadius: "8px",
    padding: "0.5rem",
    fontSize: "0.85rem",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "0.75rem",
    transition: "all 0.15s ease",
  },
};

// ==========================================================================
// HIỆU ỨNG TƯƠNG TÁC HOVER & FOCUS QUA CSS TEXT
// ==========================================================================
const customStyleAndAnimationCSS = `
  /* Đổi màu viền sang xanh lục bảo thể thao khi focus ô nhập liệu */
  input:focus {
    border-color: #059669 !important;
    background-color: #ffffff !important;
    box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.12) !important;
  }

  /* Hiệu ứng sáng bóng phát quang khi Hover nút Đăng nhập / Đăng ký chính */
  .btn-primary-glow:hover {
    background-color: #059669 !important;
    box-shadow: 0 10px 15px -3px rgba(5, 150, 105, 0.3) !important;
    transform: translateY(-1px);
  }
  .btn-primary-glow:active {
    transform: translateY(0px);
  }

  /* Hiệu ứng nút tạo tài khoản */
  .btn-secondary-outline:hover {
    background-color: #f1f5f9 !important;
    border-color: #0f172a !important;
  }
`;

export default DangNhap;