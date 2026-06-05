import { useState, useEffect } from "react";

const API_URL = "http://localhost:3001";

export default function AdminNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image_url: "",
    category: "Tất cả",
    link_path: ""
  });

  const token = localStorage.getItem("football_token");

  // Fetch all news
  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/news`);
      if (response.ok) {
        const data = await response.json();
        setNews(data);
      } else {
        alert("Lỗi: " + response.status);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Không kết nối được server");
    } finally {
      setLoading(false);
    }
  };

  // Load news on mount
  useEffect(() => {
    fetchNews();
  }, []);

  // Handle form input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add or update news
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Vui lòng nhập đầy đủ Tiêu đề và Mô tả");
      return;
    }

    try {
      const url = editingId ? `${API_URL}/news/${editingId}` : `${API_URL}/news`;
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert(editingId ? "✅ Cập nhật tin tức thành công!" : "✅ Thêm tin tức thành công!");
        setFormData({ title: "", description: "", image_url: "", category: "Tất cả", link_path: "" });
        setEditingId(null);
        setShowForm(false);
        fetchNews();
      } else {
        const err = await response.json();
        alert("❌ Lỗi: " + (err.message || response.status));
      }
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi kết nối server");
    }
  };

  // Edit news
  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      description: item.description,
      image_url: item.image_url || "",
      category: item.category || "Tất cả",
      link_path: item.link_path || ""
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  // Delete news
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa tin tức này?")) return;

    try {
      const response = await fetch(`${API_URL}/news/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert("✅ Xóa tin tức thành công!");
        fetchNews();
      } else {
        alert("❌ Lỗi: " + response.status);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi kết nối server");
    }
  };

  // Cancel edit
  const handleCancel = () => {
    setFormData({ title: "", description: "", image_url: "", category: "Tất cả", link_path: "" });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div style={{ padding: "2rem", background: "#fff" }}>
      <h2 style={{ color: "#333", marginBottom: "1.5rem" }}>📰 Quản Lý Tin Tức</h2>

      {/* Add/Edit Form */}
      {showForm && (
        <div style={{
          background: "#f9f9f9",
          padding: "1.5rem",
          borderRadius: "8px",
          marginBottom: "2rem",
          border: "1px solid #ddd"
        }}>
          <h3>{editingId ? "✏️ Chỉnh Sửa Tin Tức" : "➕ Thêm Tin Tức Mới"}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gap: "1rem" }}>
              <div>
                <label style={{ fontWeight: "bold" }}>Tiêu đề:</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Nhập tiêu đề tin tức"
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    marginTop: "0.5rem",
                    fontSize: "1rem"
                  }}
                />
              </div>

              <div>
                <label style={{ fontWeight: "bold" }}>Mô tả/Nội dung:</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Nhập mô tả tin tức"
                  rows="5"
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    marginTop: "0.5rem",
                    fontSize: "1rem",
                    fontFamily: "Arial, sans-serif"
                  }}
                />
              </div>

              <div>
                <label style={{ fontWeight: "bold" }}>Link ảnh:</label>
                <input
                  type="text"
                  name="image_url"
                  value={formData.image_url}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    marginTop: "0.5rem",
                    fontSize: "1rem"
                  }}
                />
              </div>

              <div>
                <label style={{ fontWeight: "bold" }}>Danh mục:</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    marginTop: "0.5rem",
                    fontSize: "1rem"
                  }}
                >
                  <option>Tất cả</option>
                  <option>Giải Sân 5</option>
                  <option>Giải Lão Tướng</option>
                  <option>Giải Trẻ</option>
                </select>
              </div>

              <div>
                <label style={{ fontWeight: "bold" }}>Link tin tức:</label>
                <input
                  type="text"
                  name="link_path"
                  value={formData.link_path}
                  onChange={handleInputChange}
                  placeholder="/tintuc/chi-tiet-1"
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    marginTop: "0.5rem",
                    fontSize: "1rem"
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: "0.8rem",
                    background: "#667eea",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "1rem"
                  }}
                >
                  {editingId ? "✏️ Cập Nhật" : "➕ Thêm"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{
                    flex: 1,
                    padding: "0.8rem",
                    background: "#999",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "1rem"
                  }}
                >
                  ❌ Hủy
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Add Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          style={{
            padding: "0.8rem 1.5rem",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
            marginBottom: "1.5rem",
            fontSize: "1rem"
          }}
        >
          ➕ Thêm Tin Tức Mới
        </button>
      )}

      {/* Loading */}
      {loading && <p>⏳ Đang tải...</p>}

      {/* News List */}
      {!loading && news.length > 0 && (
        <div>
          <h3>📋 Danh sách tin tức ({news.length})</h3>
          <div style={{
            display: "grid",
            gap: "1rem",
            marginTop: "1rem"
          }}>
            {news.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: "1rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  background: "#fafafa",
                  display: "grid",
                  gridTemplateColumns: "1fr 150px",
                  gap: "1rem",
                  alignItems: "start"
                }}
              >
                <div>
                  <h4 style={{ margin: "0 0 0.5rem 0", color: "#333" }}>{item.title}</h4>
                  <p style={{ margin: "0 0 0.5rem 0", color: "#666", fontSize: "0.9rem" }}>
                    {item.description.substring(0, 100)}...
                  </p>
                  <p style={{ margin: "0.5rem 0", color: "#999", fontSize: "0.85rem" }}>
                    📂 {item.category} | 🔗 {item.link_path}
                  </p>
                </div>
                <div style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexDirection: "column"
                }}>
                  <button
                    onClick={() => handleEdit(item)}
                    style={{
                      padding: "0.6rem",
                      background: "#ffc107",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: "0.9rem"
                    }}
                  >
                    ✏️ Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      padding: "0.6rem",
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: "0.9rem"
                    }}
                  >
                    🗑️ Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && news.length === 0 && (
        <p style={{ color: "#999", textAlign: "center", padding: "2rem" }}>
          📭 Chưa có tin tức nào. Hãy thêm tin tức mới!
        </p>
      )}
    </div>
  );
}
