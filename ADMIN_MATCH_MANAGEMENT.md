# Hướng Dẫn Quản Lý Lịch Thi Đấu - Admin

## 📋 Tổng Quan Tính Năng

Admin có thể **thêm, sửa, xóa** lịch thi đấu trực tiếp trên trang Lịch Thi Đấu.

### Tài khoản Admin mặc định:
- **Username**: `loicute`
- **Password**: `123456`

---

## 🔧 Backend API Endpoints (New)

### 1. Thêm trận đấu mới
```bash
POST /matches
Authorization: Bearer {token}
Content-Type: application/json

{
  "round": "Vòng 1",
  "doi1": "Trường Chinh FC",
  "doi2": "Duy Tân FC",
  "score": "2-1",
  "date": "2026-06-25",
  "time": "15:30"
}
```

### 2. Cập nhật trận đấu
```bash
PUT /matches/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "round": "Vòng 2",
  "doi1": "Trường Chinh FC",
  "doi2": "Duy Tân FC",
  "score": "3-1",
  "date": "2026-06-25",
  "time": "18:00"
}
```

### 3. Xóa trận đấu
```bash
DELETE /matches/{id}
Authorization: Bearer {token}
```

---

## 🖥️ Frontend - Giao Diện Admin

### Khi đăng nhập với tài khoản Admin:

1. **Nút "➕ Thêm trận đấu"** sẽ xuất hiện ở đầu trang
   - Nhấn để mở form thêm trận đấu mới
   - Nhập thông tin: Vòng đấu, 2 đội, tỉ số, ngày, giờ
   - Nhấn "➕ Thêm" để lưu

2. **Nút "✏️" (sửa)** trên mỗi trận đấu
   - Nhấn để chỉnh sửa thông tin trận đấu
   - Cập nhật dữ liệu
   - Nhấn "💾 Cập nhật" để lưu

3. **Nút "🗑️" (xóa)** trên mỗi trận đấu
   - Nhấn để xóa trận đấu
   - Xác nhận xóa trong hộp thoại

### Form thêm/sửa trận đấu:
```
┌─────────────────────────────────────────┐
│   ➕ Thêm trận đấu mới                   │
├─────────────────────────────────────────┤
│ Vòng đấu:  [Vòng 1        ]             │
│ Đội nhà:   [Trường Chinh FC]             │
│ Đội khách: [Duy Tân FC    ]             │
├─────────────────────────────────────────┤
│ Tỉ số: [2-1     ] Ngày: [2026-06-25]    │
│ Giờ:   [15:30   ]                       │
├─────────────────────────────────────────┤
│ [➕ Thêm]  [✕ Hủy]                     │
└─────────────────────────────────────────┘
```

---

## 📁 Files Được Thay Đổi

### 1. Backend: `d:\webcuoiki\backend\server.js`
- ✅ Thêm endpoint `POST /matches` - Thêm trận đấu (Admin only)
- ✅ Thêm endpoint `PUT /matches/:id` - Cập nhật trận đấu (Admin only)
- ✅ Thêm endpoint `DELETE /matches/:id` - Xóa trận đấu (Admin only)
- ✅ Kiểm tra quyền Admin trên mỗi endpoint

### 2. Frontend: `d:\webcuoiki\loi123\src\pages\LichThiDau.jsx`
- ✅ Lấy dữ liệu matches từ API (thay vì hardcode)
- ✅ Kiểm tra user role từ localStorage
- ✅ Hiển thị nút "Thêm trận đấu" cho Admin
- ✅ Hiển thị nút "✏️" (sửa) và "🗑️" (xóa) cho mỗi trận
- ✅ Form thêm/sửa trận đấu tích hợp
- ✅ Gọi API để lưu/cập nhật/xóa dữ liệu

### 3. Login: `d:\webcuoiki\loi123\src\pages\DangNhap.jsx`
- ✅ Lưu `role` vào localStorage (`football_role`)
- ✅ Đã hỗ trợ từ trước, không cần thay đổi

---

## 🚀 Cách Sử Dụng

### 1. Đăng nhập với Admin
```
Trang: http://localhost:3000/dangnhap
Tài khoản: loicute
Mật khẩu: 123456
Nhấn "ĐĂNG NHẬP"
```

### 2. Vào Lịch Thi Đấu
```
Click "LỊCH THI ĐẤU" trong menu
Sẽ thấy nút "➕ Thêm trận đấu"
```

### 3. Thêm Trận Đấu
```
1. Nhấn "➕ Thêm trận đấu"
2. Điền thông tin:
   - Vòng đấu: VD "Vòng 1", "Vòng 2"
   - Đội nhà: Tên đội
   - Đội khách: Tên đội
   - Tỉ số: "2-1", "0-0", etc
   - Ngày: Chọn từ lịch
   - Giờ: 15:30, 18:00, etc
3. Nhấn "➕ Thêm"
4. Trận đấu sẽ xuất hiện ngay lập tức
```

### 4. Sửa Trận Đấu
```
1. Tìm trận đấu cần sửa
2. Nhấn nút "✏️" bên cạnh trận đấu
3. Form sẽ mở để chỉnh sửa
4. Cập nhật thông tin
5. Nhấn "💾 Cập nhật"
```

### 5. Xóa Trận Đấu
```
1. Tìm trận đấu cần xóa
2. Nhấn nút "🗑️" bên cạnh trận đấu
3. Xác nhận trong hộp thoại
4. Trận đấu sẽ bị xóa
```

---

## 🔒 Bảo Mật

- ✅ Chỉ Admin (role="admin") mới có quyền thêm/sửa/xóa
- ✅ Cần token JWT hợp lệ
- ✅ Backend kiểm tra quyền trên mỗi request
- ✅ User thường không thấy các nút quản lý

---

## 💾 Dữ Liệu Lưu Trữ

Tất cả dữ liệu được lưu trong **Database MySQL**:
- Bảng: `matches`
- Cột: `id, round, doi1, doi2, score, date, time, created_at`

Khi xóa trận đấu, các `match_events` liên quan cũng bị xóa theo.

---

## 🐛 Troubleshooting

### Backend không hoạt động?
```bash
cd backend
npm install
npm start
# Server chạy trên http://localhost:3001
```

### Frontend không tải dữ liệu?
```
1. Kiểm tra Console (F12) xem có lỗi gì
2. Kiểm tra Network tab xem API calls
3. Kiểm tra database có dữ liệu không
```

### Form không hoạt động?
```
1. Kiểm tra token có hợp lệ không (localStorage)
2. Kiểm tra user role = "admin"
3. Kiểm tra API endpoint có đúng không
```

---

## 📝 Ghi Chú

- Database được khởi tạo tự động khi backend start
- Admin account `loicute` được tạo tự động
- Các trận đấu cũ vẫn còn (migrations auto-append)
- Form validate các trường bắt buộc

---

## ✅ Features Hoàn Thành

- [x] API endpoint POST /matches
- [x] API endpoint PUT /matches/:id
- [x] API endpoint DELETE /matches/:id
- [x] Admin role check
- [x] Frontend form thêm trận
- [x] Frontend form sửa trận
- [x] Frontend button xóa trận
- [x] Lưu dữ liệu vào database
- [x] Real-time update UI
- [x] Error handling
- [x] Success notifications

---

**Cập nhật: 01/06/2026**
