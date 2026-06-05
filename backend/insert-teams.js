const mysql = require("mysql2/promise");
require("dotenv").config();

async function insertTeams() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASS || "",
      database: process.env.DB_NAME || "hethongbongda",
    });

    console.log("✅ Kết nối tới database thành công");

    // Xóa dữ liệu cũ trước khi thêm mới
    console.log("📝 Xóa dữ liệu cũ...");
    await connection.execute("DELETE FROM teams1");
    console.log("✅ Dữ liệu cũ đã xóa");

    // Thêm dữ liệu Giải Phương
    console.log("📝 Thêm dữ liệu đội Giải Phương...");
    await connection.execute(`
      INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES
      ('Trường Chinh FC', 'Nguyễn Văn Hùng', 'Sân vận động Phường Trường Chinh', '/logobarca.jpg', 'academy', 'Giải Vô Địch Phường', 'phuong', 5, 14, 4, 13, 'W-W-D'),
      ('Duy Tân FC', 'Trần Minh Chiến', 'Sân mini Duy Tân', '/logo2.jpg', 'modern', 'Giải Vô Địch Phường', 'phuong', 5, 12, 5, 12, 'W-L-W'),
      ('Ngô Mây FC', 'Lê Hoàng Đức', 'Sân Phường Ngô Mây', '/logoreal.jpg', 'warrior', 'Giải Vô Địch Phường', 'phuong', 5, 6, 9, 5, 'D-D-L'),
      ('Quang Trung FC', 'Phạm Như Thuần', 'Sân Trung tâm Tỉnh', '/logoalitico.jpg', 'royal', 'Giải Vô Địch Phường', 'phuong', 5, 9, 8, 9, 'L-W-W'),
      ('Lê Lợi FC', 'Vũ Hồng Việt', 'Sân cỏ nhân tạo Lê Lợi', '/logoPSG.jpg', 'shield', 'Giải Vô Địch Phường', 'phuong', 5, 3, 11, 2, 'L-L-D'),
      ('Nguyễn Trãi FC', 'Phan Thanh Hùng', 'Sân Phường Nguyễn Trãi', '/logomc.jpg', 'star', 'Giải Vô Địch Phường', 'phuong', 5, 11, 6, 11, 'W-D-W'),
      ('Thống Nhất FC', 'Nguyễn Đức Thắng', 'Sân KĐT Thống Nhất', '/logochel.jpg', 'global', 'Giải Vô Địch Phường', 'phuong', 5, 10, 5, 10, 'W-W-L'),
      ('Trần Hưng Đạo FC', 'Hoàng Xuân Vinh', 'Sân Phường Trần Hưng Đạo', '/logoarsenal.jpg', 'steel', 'Giải Vô Địch Phường', 'phuong', 5, 8, 7, 8, 'D-W-D')
    `);

    console.log("✅ Đội Giải Phương đã được thêm (8 đội)");

    // Thêm dữ liệu Giải Sinh Viên
    console.log("📝 Thêm dữ liệu đội Giải Sinh Viên...");
    await connection.execute(`
      INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES
      ('Kinh Tế UDCK', 'Phạm Anh Tuấn', 'Sân Đại học UDCK', '/logobayern.jpg', 'royal', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 15, 3, 12, 'W-W-W'),
      ('Kỹ Thuật UDCK', 'Trần Khoa Học', 'Sân tập Kỹ Thuật', '/logotot.jpg', 'steel', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 12, 6, 9, 'W-L-W'),
      ('Luật Học UDCK', 'Võ Pháp Luật', 'Sân Luật UDCK', '/logonew.jpg', 'shield', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 8, 10, 5, 'D-W-L'),
      ('Sư Phạm UDCK', 'Lê Giáo Dục', 'Sân Sư Phạm', '/logoliver.jpg', 'academy', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 7, 12, 4, 'L-D-W'),
      ('Quảng Trị KD UDCK', 'Nguyễn Thương Mại', 'Sân KD UDCK', '/logoroma.jpg', 'coffee', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 10, 8, 9, 'W-W-L'),
      ('Công Nghệ TT UDCK', 'Tạ Công Nghệ', 'Sân Công Nghệ', '/logointer.jpg', 'forest', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 5, 14, 2, 'L-D-L'),
      ('Kế Toán UDCK', 'Phạm Kế Toán', 'Sân Kế Toán', '/logoacm.jpg', 'global', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 9, 11, 4, 'D-L-W'),
      ('Tiếng Anh UDCK', 'Tố Ngôn Ngữ', 'Sân Tiếng Anh', '/logojuve.jpg', 'mountain', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 11, 7, 8, 'W-D-D')
    `);

    console.log("✅ Đội Giải Sinh Viên đã được thêm (8 đội)");
    console.log("✅ Tổng cộng 16 đội bóng đã được thêm vào database");

    await connection.end();
  } catch (err) {
    console.error("❌ Lỗi khi thêm dữ liệu:", err.message);
    process.exit(1);
  }
}

insertTeams();
