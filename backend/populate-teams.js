const mysql = require("mysql2/promise");
require("dotenv").config();

async function populateTeams() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "hethongbongda",
  });

  try {
    // Disable foreign key checks
    await pool.execute("SET FOREIGN_KEY_CHECKS = 0");
    
    // Drop and recreate tables
    await pool.execute("DROP TABLE IF EXISTS team_history");
    await pool.execute("DROP TABLE IF EXISTS players");
    await pool.execute("DROP TABLE IF EXISTS teams");
    await pool.execute("DROP TABLE IF EXISTS team_history1");
    await pool.execute("DROP TABLE IF EXISTS players1");
    await pool.execute("SET FOREIGN_KEY_CHECKS = 1");
    console.log("✅ Old tables dropped");

    // Recreate teams table
    await pool.execute(`
      CREATE TABLE teams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        logo VARCHAR(255) DEFAULT NULL,
        logo_type VARCHAR(50) DEFAULT 'academy',
        coach VARCHAR(100) DEFAULT NULL,
        stadium VARCHAR(150) DEFAULT NULL,
        type_label VARCHAR(100) DEFAULT NULL,
        tournament_type VARCHAR(50) DEFAULT 'phuong',
        matches INT DEFAULT 0,
        points INT DEFAULT 0,
        goals INT DEFAULT 0,
        conceded INT DEFAULT 0,
        form VARCHAR(20) DEFAULT '0-0-0',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        KEY idx_tournament_type (tournament_type),
        KEY idx_points (points DESC)
      )
    `);
    console.log("✅ Teams table created");

    // Recreate players table
    await pool.execute(`
      CREATE TABLE players (
        id INT AUTO_INCREMENT PRIMARY KEY,
        team_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        shirt_number INT DEFAULT NULL,
        role VARCHAR(50) DEFAULT 'Cầu thủ',
        bio TEXT DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_players_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE,
        KEY idx_team_id (team_id),
        KEY idx_shirt_number (shirt_number)
      )
    `);
    console.log("✅ Players table created");

    // Recreate team_history table
    await pool.execute(`
      CREATE TABLE team_history (
        id INT AUTO_INCREMENT PRIMARY KEY,
        team_id INT DEFAULT NULL,
        year VARCHAR(10) NOT NULL,
        prize VARCHAR(150) NOT NULL,
        type VARCHAR(20) DEFAULT 'gold',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_history_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE
      )
    `);
    console.log("✅ Team_history table created");

    // Insert teams data
    const teamsData = [
      ["Trường Chinh FC", "/logobarca.jpg", "academy", "Nguyễn Văn Hùng", "Sân vận động Phường Trường Chinh", "Giải Vô Địch Phường", "phuong", 5, 15, 14, 4, "W-W-D"],
      ["Duy Tân FC", "/logo2.jpg", "modern", "Trần Minh Chiến", "Sân mini Duy Tân", "Giải Vô Địch Phường", "phuong", 5, 13, 12, 5, "W-W-L"],
      ["Ngô Mây FC", "/logoreal.jpg", "warrior", "Lê Hoàng Đức", "Sân Phường Ngô Mây", "Giải Vô Địch Phường", "phuong", 5, 9, 6, 9, "D-L-L"],
      ["Quang Trung FC", "/logoalitico.jpg", "royal", "Phạm Như Thuần", "Sân Trung tâm Tỉnh", "Giải Vô Địch Phường", "phuong", 5, 11, 9, 8, "W-D-D"],
      ["Lê Lợi FC", "/logoPSG.jpg", "shield", "Vũ Hồng Việt", "Sân cỏ nhân tạo Lê Lợi", "Giải Vô Địch Phường", "phuong", 5, 3, 3, 11, "L-L-L"],
      ["Nguyễn Trãi FC", "/logomc.jpg", "star", "Phan Thanh Hùng", "Sân Phường Nguyễn Trãi", "Giải Vô Địch Phường", "phuong", 5, 12, 11, 6, "W-W-L"],
      ["Thống Nhất FC", "/logochel.jpg", "global", "Nguyễn Đức Thắng", "Sân KĐT Thống Nhất", "Giải Vô Địch Phường", "phuong", 5, 10, 10, 5, "W-D-L"],
      ["Đặng Tất Đạt FC", "/logoliverpool.jpg", "steel", "Hồ Hoàng Nam", "Sân bóng đá Đặng Tất Đạt", "Giải Vô Địch Phường", "phuong", 5, 8, 8, 10, "D-L-L"],
      ["Quyết Thắng FC", "/logoarizona.jpg", "wave", "Vũ Hoàng Việt", "Sân Quyết Thắng", "Giải Vô Địch Phường", "phuong", 5, 14, 13, 3, "W-W-W"],
      ["Tây Nguyên FC", "/logobrazil.jpg", "mountain", "Đặng Hoàng Gia", "Sân vận động Tây Nguyên", "Giải Vô Địch Phường", "phuong", 5, 11, 11, 7, "W-D-L"],
      ["Kinh Tế UDCK", "/logobayern.jpg", "royal", "Thầy Lê Văn Minh", "Sân đa năng UDCK", "Giải Sinh Viên UDCK", "sinhvien", 4, 12, 15, 2, "W-W-W"],
      ["Kỹ Thuật UDCK", "/logotot.jpg", "steel", "Thầy Nguyễn Hoàng", "Sân đa năng UDCK", "Giải Sinh Viên UDCK", "sinhvien", 4, 10, 11, 5, "W-D-L"],
      ["Luật Học UDCK", "/logonew.jpg", "shield", "Cô Nguyễn Thị Thảo", "Sân Ký túc xá UDCK", "Giải Sinh Viên UDCK", "sinhvien", 4, 6, 6, 6, "W-D-L"],
      ["Sư Phạm UDCK", "/logoliver.jpg", "academy", "Thầy Phan Ngọc", "Sân trung tâm thể thao", "Giải Sinh Viên UDCK", "sinhvien", 4, 8, 5, 7, "D-W-L"],
      ["Quảng Trị KD UDCK", "/logoroma.jpg", "coffee", "Anh Nguyễn Đăk", "Sân huyện Đăk Hà", "Giải Sinh Viên UDCK", "sinhvien", 4, 9, 10, 4, "W-D-L"],
      ["Công Nghệ TT UDCK", "/logointer.jpg", "forest", "Anh Sa Thầy", "Sân huyện Sa Thầy", "Giải Sinh Viên UDCK", "sinhvien", 4, 5, 3, 9, "L-D-L"],
      ["Kế Toán UDCK", "/logoacm.jpg", "global", "Thầy Bùi Tiến", "Sân TT Plei Kần", "Giải Sinh Viên UDCK", "sinhvien", 4, 7, 7, 8, "W-D-L"],
      ["Tiếng Anh UDCK", "/logojuve.jpg", "mountain", "Thầy Y Bloong", "Sân huyện Đăk Glei", "Giải Sinh Viên UDCK", "sinhvien", 4, 11, 9, 5, "W-W-D"],
    ];

    for (const team of teamsData) {
      await pool.execute(
        `INSERT INTO teams (name, logo, logo_type, coach, stadium, type_label, tournament_type, matches, points, goals, conceded, form) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        team
      );
    }
    console.log("✅ Teams data inserted successfully");

    // Insert players data
    const playersData = [
      // Team 1: Trường Chinh FC
      [1, "Hoàng Anh (C)", 10, "Tiền đạo", "Đội trưởng, cầu thủ chuyên nghiệp, kinh nghiệm 8 năm"],
      [1, "Tiến Đạt", 7, "Tiền vệ", "Tiền vệ cánh trái, tốc độ nhanh, kỹ thuật tốt"],
      [1, "Văn Đức", 5, "Hậu vệ", "Hậu vệ phòng ngự, phòng chống tốt"],
      [1, "Nguyễn Văn Anh", 1, "Thủ môn", "Thủ môn kinh nghiệm, phản ứng nhanh"],
      [1, "Trần Minh Bảo", 3, "Hậu vệ", "Hậu vệ trái, tấn công hỗ trợ"],
      [1, "Lê Hoàng Cường", 6, "Tiền vệ", "Tiền vệ công thủ toàn năng"],
      [1, "Phạm Thành Long", 11, "Tiền đạo", "Tiền đạo cánh phải, dứt điểm chính xác"],
      [1, "Vũ Hoàng Nam", 8, "Tiền vệ", "Tiền vệ trung tâm, chuyển bóng tốt"],
      [1, "Đặng Phan Đăng", 2, "Hậu vệ", "Hậu vệ phải, cắt bóng kịp thời"],
      // Team 2: Duy Tân FC
      [2, "Quốc Bảo", 10, "Tiền đạo", "Tiền đạo chính, ghi bàn nhiều"],
      [2, "Minh Tú", 7, "Tiền vệ", "Tiền vệ cánh, tấn công tốt"],
      [2, "Tuấn Hải", 5, "Hậu vệ", "Hậu vệ trung tâm"],
      [2, "Phạm Hải Dương", 1, "Thủ môn", "Thủ môn tài ba"],
      [2, "Hoàng Anh Duy", 3, "Hậu vệ", "Hậu vệ trái"],
      [2, "Võ Tiến Danh", 6, "Tiền vệ", "Tiền vệ phòng ngự"],
      [2, "Nguyễn Đình Trọng", 11, "Tiền đạo", "Tiền đạo cánh phải"],
      [2, "Bùi Duy Mạnh", 8, "Tiền vệ", "Tiền vệ trung tâm"],
      [2, "Lê Văn Xuân", 2, "Hậu vệ", "Hậu vệ phải"],
      // Team 3: Ngô Mây FC
      [3, "Đức Thắng", 10, "Tiền đạo", "Tiền đạo"],
      [3, "Văn Thanh", 7, "Tiền vệ", "Tiền vệ cánh"],
      [3, "Bùi Xuân Hiếu", 5, "Hậu vệ", "Hậu vệ"],
      [3, "Đỗ Hoài Nam", 1, "Thủ môn", "Thủ môn"],
    ];

    for (const player of playersData) {
      await pool.execute(
        `INSERT INTO players (team_id, name, shirt_number, role, bio) VALUES (?, ?, ?, ?, ?)`,
        player
      );
    }
    console.log("✅ Players data inserted successfully");

    // Insert team history
    const historyData = [
      [1, "2025", "Vô địch giải bóng đá vô địch Tỉnh Kon Tum", "gold"],
      [1, "2024", "Hạng Ba giải phong trào toàn tỉnh", "bronze"],
      [2, "2024", "Vô địch Cup Các CLB Mạnh Tây Nguyên", "gold"],
      [3, "2024", "Hạng Ba giải bóng đá vô địch Tỉnh Kon Tum", "bronze"],
      [4, "2023", "Vô địch giải bóng đá phong trào Thành phố Kon Tum", "gold"],
      [6, "2025", "Hạng Ba Cúp các CLB vùng Cao Nguyên", "bronze"],
    ];

    for (const history of historyData) {
      await pool.execute(
        `INSERT INTO team_history (team_id, year, prize, type) VALUES (?, ?, ?, ?)`,
        history
      );
    }
    console.log("✅ Team history data inserted successfully");

    console.log("✅ Database population completed!");
    await pool.end();
  } catch (err) {
    console.error("❌ Error populating database:", err.message);
    await pool.end();
    process.exit(1);
  }
}

populateTeams();
