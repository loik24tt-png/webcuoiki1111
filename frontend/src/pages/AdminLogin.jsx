import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminPanel from "./AdminPanel.jsx";

const API = "http://localhost:3001";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Kiểm tra xem đã login là admin chưa
  useEffect(() => {
    const token = localStorage.getItem("football_token");
    const role = localStorage.getItem("football_role");

    if (token && role === "admin") {
      setIsAdmin(true);
    }
    setIsChecking(false);
  }, []);

  // Xử lý đăng nhập admin
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setIsLoading(true);

    if (!username.trim() || !password.trim()) {
      setLoginError("❌ Vui lòng nhập username và password");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Đăng nhập thất bại");
      }

      // Kiểm tra xem có phải admin không
      if (data.user.role !== "admin") {
        setLoginError("❌ Tài khoản này không có quyền admin");
        setIsLoading(false);
        return;
      }

      // Lưu vào localStorage
      localStorage.setItem("football_token", data.token);
      localStorage.setItem("football_role", data.user.role);
      localStorage.setItem("football_username", data.user.username);

      // Chuyển sang admin panel
      setIsAdmin(true);
      setUsername("");
      setPassword("");
    } catch (err) {
      setLoginError("❌ " + (err.message || "Lỗi đăng nhập"));
    } finally {
      setIsLoading(false);
    }
  };

  // Xử lý đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("football_token");
    localStorage.removeItem("football_role");
    localStorage.removeItem("football_username");
    setIsAdmin(false);
    setUsername("");
    setPassword("");
    setLoginError("");
  };

  if (isChecking) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <p>🔄 Đang kiểm tra...</p>
      </div>
    );
  }

  // Nếu đã là admin, hiện AdminPanel
  if (isAdmin) {
    return (
      <div>
        <AdminPanel onLogout={handleLogout} />
      </div>
    );
  }

  // Nếu chưa admin, hiện form login
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    }}>
      <div style={{
        background: "white",
        padding: "2.5rem",
        borderRadius: "12px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        width: "100%",
        maxWidth: "400px"
      }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>👨‍💼</h1>
          <h2 style={{ fontSize: "1.5rem", color: "#333", marginBottom: "0.3rem" }}>
            Admin Portal
          </h2>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>
            Đăng nhập bằng tài khoản quản trị viên
          </p>
        </div>

        {loginError && (
          <div style={{
            padding: "1rem",
            marginBottom: "1.5rem",
            background: "#f8d7da",
            color: "#721c24",
            borderRadius: "6px",
            border: "1px solid #f5c6cb"
          }}>
            {loginError}
          </div>
        )}

        <form onSubmit={handleAdminLogin}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
              color: "#333"
            }}>
              👤 Tên đăng nhập
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập username admin"
              style={{
                width: "100%",
                padding: "0.8rem",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box",
                transition: "border-color 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
              color: "#333"
            }}>
              🔐 Mật khẩu
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              style={{
                width: "100%",
                padding: "0.8rem",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                boxSizing: "border-box",
                transition: "border-color 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "0.9rem",
              background: isLoading ? "#ccc" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: isLoading ? "not-allowed" : "pointer",
              transition: "transform 0.2s",
              marginBottom: "1rem"
            }}
            onMouseDown={(e) => !isLoading && (e.target.style.transform = "scale(0.98)")}
            onMouseUp={(e) => !isLoading && (e.target.style.transform = "scale(1)")}
          >
            {isLoading ? "🔄 Đang xử lý..." : "🚀 Đăng Nhập Admin"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            style={{
              width: "100%",
              padding: "0.9rem",
              background: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background 0.3s"
            }}
            onMouseEnter={(e) => e.target.style.background = "#5a6268"}
            onMouseLeave={(e) => e.target.style.background = "#6c757d"}
          >
            ⬅️ Quay Lại Trang Chủ
          </button>
        </form>

        <div style={{
          marginTop: "1.5rem",
          padding: "1rem",
          background: "#e7f3ff",
          borderRadius: "6px",
          border: "1px solid #b3d9ff",
          fontSize: "0.85rem",
          color: "#004085"
        }}>
          <strong>💡 Gợi ý:</strong>
          <p style={{ marginTop: "0.5rem", marginBottom: "0" }}>
            Admin mặc định: <strong>loicute</strong> / <strong>123456</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
