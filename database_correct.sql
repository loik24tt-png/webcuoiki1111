-- ============================================================================
-- 🏆 BẢNG QUẢN LÝ ĐỘI BÓNG (Teams) - Giải Vô Địch Phường & Sinh Viên
-- ============================================================================
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS team_history1;
DROP TABLE IF EXISTS players1;
DROP TABLE IF EXISTS teams1;

SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE IF NOT EXISTS teams1 (
  id INT(11) NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL UNIQUE,
  coach VARCHAR(100),
  stadium VARCHAR(150),
  logo VARCHAR(255),
  logo_type VARCHAR(50) DEFAULT 'academy',
  type_label VARCHAR(100),
  tournament_type VARCHAR(50) DEFAULT 'phuong' COMMENT 'phuong hoặc sinhvien',
  matches INT(11) DEFAULT 0,
  goals INT(11) DEFAULT 0,
  conceded INT(11) DEFAULT 0,
  points INT(11) DEFAULT 0,
  form VARCHAR(20) DEFAULT 'W-D-L',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tournament_type (tournament_type),
  KEY idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================================
-- 👥 BẢNG QUẢN LÝ CẦU THỦ (Players) - Chi tiết đội
-- ============================================================================
CREATE TABLE IF NOT EXISTS players1 (
  id INT(11) NOT NULL AUTO_INCREMENT,
  team_id INT(11) NOT NULL,
  name VARCHAR(100) NOT NULL,
  shirt_number INT(11),
  role VARCHAR(50) DEFAULT 'Cầu thủ',
  bio TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (team_id) REFERENCES teams1(id) ON DELETE CASCADE,
  KEY idx_team_id (team_id),
  KEY idx_shirt_number (shirt_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================================
-- 🏅 BẢNG LỊCH SỬ GIẢI THƯỞNG (Team History)
-- ============================================================================
CREATE TABLE IF NOT EXISTS team_history1 (
  id INT(11) NOT NULL AUTO_INCREMENT,
  team_id INT(11) NOT NULL,
  year VARCHAR(10),
  prize VARCHAR(200) NOT NULL,
  type VARCHAR(20) DEFAULT 'gold' COMMENT 'gold, silver, bronze',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (team_id) REFERENCES teams1(id) ON DELETE CASCADE,
  KEY idx_team_id (team_id),
  KEY idx_year (year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================================
-- 🎓 CHÈN DỮ LIỆU ĐỘI BÓNG - GIẢI PHƯƠNG
-- ============================================================================
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES
('Trường Chinh FC', 'Nguyễn Văn Hùng', 'Sân vận động Phường Trường Chinh', '/logobarca.jpg', 'academy', 'Giải Vô Địch Phường', 'phuong', 5, 14, 4, 13, 'W-W-D'),
('Duy Tân FC', 'Trần Minh Chiến', 'Sân mini Duy Tân', '/logo2.jpg', 'modern', 'Giải Vô Địch Phường', 'phuong', 5, 12, 5, 12, 'W-L-W'),
('Ngô Mây FC', 'Lê Hoàng Đức', 'Sân Phường Ngô Mây', '/logoreal.jpg', 'warrior', 'Giải Vô Địch Phường', 'phuong', 5, 6, 9, 5, 'D-D-L'),
('Quang Trung FC', 'Phạm Như Thuần', 'Sân Trung tâm Tỉnh', '/logoalitico.jpg', 'royal', 'Giải Vô Địch Phường', 'phuong', 5, 9, 8, 9, 'L-W-W'),
('Lê Lợi FC', 'Vũ Hồng Việt', 'Sân cỏ nhân tạo Lê Lợi', '/logoPSG.jpg', 'shield', 'Giải Vô Địch Phường', 'phuong', 5, 3, 11, 2, 'L-L-D'),
('Nguyễn Trãi FC', 'Phan Thanh Hùng', 'Sân Phường Nguyễn Trãi', '/logomc.jpg', 'star', 'Giải Vô Địch Phường', 'phuong', 5, 11, 6, 11, 'W-D-W'),
('Thống Nhất FC', 'Nguyễn Đức Thắng', 'Sân KĐT Thống Nhất', '/logochel.jpg', 'global', 'Giải Vô Địch Phường', 'phuong', 5, 10, 5, 10, 'W-W-L'),
('Trần Hưng Đạo FC', 'Hoàng Xuân Vinh', 'Sân Phường Trần Hưng Đạo', '/logoarsenal.jpg', 'steel', 'Giải Vô Địch Phường', 'phuong', 5, 8, 7, 8, 'D-W-D');

-- ============================================================================
-- 🎓 CHÈN DỮ LIỆU ĐỘI BÓNG - GIẢI SINH VIÊN
-- ============================================================================
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES
('Kinh Tế UDCK', 'Phạm Anh Tuấn', 'Sân Đại học UDCK', '/logobayern.jpg', 'royal', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 15, 3, 12, 'W-W-W'),
('Kỹ Thuật UDCK', 'Trần Khoa Học', 'Sân tập Kỹ Thuật', '/logotot.jpg', 'steel', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 12, 6, 9, 'W-L-W'),
('Luật Học UDCK', 'Võ Pháp Luật', 'Sân Luật UDCK', '/logonew.jpg', 'shield', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 8, 10, 5, 'D-W-L'),
('Sư Phạm UDCK', 'Lê Giáo Dục', 'Sân Sư Phạm', '/logoliver.jpg', 'academy', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 7, 12, 4, 'L-D-W'),
('Quảng Trị KD UDCK', 'Nguyễn Thương Mại', 'Sân KD UDCK', '/logoroma.jpg', 'coffee', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 10, 8, 9, 'W-W-L'),
('Công Nghệ TT UDCK', 'Tạ Công Nghệ', 'Sân Công Nghệ', '/logointer.jpg', 'forest', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 5, 14, 2, 'L-D-L'),
('Kế Toán UDCK', 'Phạm Kế Toán', 'Sân Kế Toán', '/logoacm.jpg', 'global', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 9, 11, 4, 'D-L-W'),
('Tiếng Anh UDCK', 'Tố Ngôn Ngữ', 'Sân Tiếng Anh', '/logojuve.jpg', 'mountain', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 11, 7, 8, 'W-D-D');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - TRƯỜNG CHINH FC (ID: 1)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(1, 'Hoàng Anh', 1, 'Thủ môn'),
(1, 'Tiến Đạt', 2, 'Hậu vệ'),
(1, 'Văn Đức', 3, 'Hậu vệ'),
(1, 'Nguyễn Văn Anh', 4, 'Hậu vệ'),
(1, 'Trần Minh Bảo', 5, 'Tiền vệ'),
(1, 'Lê Hoàng Cường', 6, 'Tiền vệ'),
(1, 'Phạm Thành Long', 7, 'Tiền vệ'),
(1, 'Vũ Hoàng Nam', 8, 'Tiền vệ'),
(1, 'Đặng Phan Đăng', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - DUY TÂN FC (ID: 2)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(2, 'Minh Tuấn', 1, 'Thủ môn'),
(2, 'Huy Hoàng', 2, 'Hậu vệ'),
(2, 'Quốc Bảo', 3, 'Hậu vệ'),
(2, 'Anh Tài', 4, 'Hậu vệ'),
(2, 'Trí Đức', 5, 'Tiền vệ'),
(2, 'Hải Minh', 6, 'Tiền vệ'),
(2, 'Vinh Phát', 7, 'Tiền vệ'),
(2, 'Công Luận', 8, 'Tiền vệ'),
(2, 'Tú Anh', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - NGÔ MÂY FC (ID: 3)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(3, 'Thanh Hải', 1, 'Thủ môn'),
(3, 'Đình Hùng', 2, 'Hậu vệ'),
(3, 'Chí Bình', 3, 'Hậu vệ'),
(3, 'Sơn Minh', 4, 'Hậu vệ'),
(3, 'Phong Long', 5, 'Tiền vệ'),
(3, 'Kiên Cương', 6, 'Tiền vệ'),
(3, 'Hùng Tùng', 7, 'Tiền vệ'),
(3, 'Tâm Đức', 8, 'Tiền vệ'),
(3, 'Anh Huy', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - QUANG TRUNG FC (ID: 4)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(4, 'Lâm Anh', 1, 'Thủ môn'),
(4, 'Khắc Hùng', 2, 'Hậu vệ'),
(4, 'Minh Tuấn', 3, 'Hậu vệ'),
(4, 'Đạt Phong', 4, 'Hậu vệ'),
(4, 'Tuấn Mạnh', 5, 'Tiền vệ'),
(4, 'Hải Đức', 6, 'Tiền vệ'),
(4, 'Tú Anh', 7, 'Tiền vệ'),
(4, 'Bảo Nhi', 8, 'Tiền vệ'),
(4, 'Thanh Tuấn', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - LÊ LỢI FC (ID: 5)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(5, 'Hùng Vương', 1, 'Thủ môn'),
(5, 'Lực Cương', 2, 'Hậu vệ'),
(5, 'Văn Tuấn', 3, 'Hậu vệ'),
(5, 'Huy Hiệp', 4, 'Hậu vệ'),
(5, 'Minh Tiến', 5, 'Tiền vệ'),
(5, 'Cường Thạo', 6, 'Tiền vệ'),
(5, 'Tâm Chính', 7, 'Tiền vệ'),
(5, 'Mạnh Quyết', 8, 'Tiền vệ'),
(5, 'Bảo Linh', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - NGUYỄN TRÃI FC (ID: 6)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(6, 'Long Nhân', 1, 'Thủ môn'),
(6, 'Bảo Khánh', 2, 'Hậu vệ'),
(6, 'Minh Sơn', 3, 'Hậu vệ'),
(6, 'Tuấn Hùng', 4, 'Hậu vệ'),
(6, 'Đức Thắng', 5, 'Tiền vệ'),
(6, 'Tâm Phác', 6, 'Tiền vệ'),
(6, 'Vinh Tường', 7, 'Tiền vệ'),
(6, 'Huy Lâm', 8, 'Tiền vệ'),
(6, 'Anh Vũ', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - THỐNG NHẤT FC (ID: 7)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(7, 'Phúc Lâm', 1, 'Thủ môn'),
(7, 'Khánh Hoàng', 2, 'Hậu vệ'),
(7, 'Sơn Việt', 3, 'Hậu vệ'),
(7, 'Bảo Linh', 4, 'Hậu vệ'),
(7, 'Mạnh Tân', 5, 'Tiền vệ'),
(7, 'Hùng Anh', 6, 'Tiền vệ'),
(7, 'Tường Vy', 7, 'Tiền vệ'),
(7, 'Long Hải', 8, 'Tiền vệ'),
(7, 'Minh Khôi', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - TRẦN HƯNG ĐẠO FC (ID: 8)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(8, 'Thắng Hải', 1, 'Thủ môn'),
(8, 'Quốc Huy', 2, 'Hậu vệ'),
(8, 'Anh Tuấn', 3, 'Hậu vệ'),
(8, 'Bảo Nhân', 4, 'Hậu vệ'),
(8, 'Đức Hùng', 5, 'Tiền vệ'),
(8, 'Tâm Kiên', 6, 'Tiền vệ'),
(8, 'Mạnh Tâm', 7, 'Tiền vệ'),
(8, 'Huy Phong', 8, 'Tiền vệ'),
(8, 'Vinh Hào', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - KINH TẾ UDCK (ID: 9)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(9, 'Hoàng Long', 1, 'Thủ môn'),
(9, 'Minh Phong', 2, 'Hậu vệ'),
(9, 'Anh Bảo', 3, 'Hậu vệ'),
(9, 'Tuấn Khánh', 4, 'Hậu vệ'),
(9, 'Hùng Đức', 5, 'Tiền vệ'),
(9, 'Tâm Hải', 6, 'Tiền vệ'),
(9, 'Sơn Minh', 7, 'Tiền vệ'),
(9, 'Bảo Tú', 8, 'Tiền vệ'),
(9, 'Việt Hùng', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - KỸ THUẬT UDCK (ID: 10)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(10, 'Lâm Hùng', 1, 'Thủ môn'),
(10, 'Khắc Long', 2, 'Hậu vệ'),
(10, 'Minh Tuấn', 3, 'Hậu vệ'),
(10, 'Đạt Phong', 4, 'Hậu vệ'),
(10, 'Tuấn Mạnh', 5, 'Tiền vệ'),
(10, 'Hải Đức', 6, 'Tiền vệ'),
(10, 'Tú Anh', 7, 'Tiền vệ'),
(10, 'Bảo Nhi', 8, 'Tiền vệ'),
(10, 'Thanh Tuấn', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - LUẬT HỌC UDCK (ID: 11)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(11, 'Hùng Vương', 1, 'Thủ môn'),
(11, 'Lực Cương', 2, 'Hậu vệ'),
(11, 'Văn Tuấn', 3, 'Hậu vệ'),
(11, 'Huy Hiệp', 4, 'Hậu vệ'),
(11, 'Minh Tiến', 5, 'Tiền vệ'),
(11, 'Cường Thạo', 6, 'Tiền vệ'),
(11, 'Tâm Chính', 7, 'Tiền vệ'),
(11, 'Mạnh Quyết', 8, 'Tiền vệ'),
(11, 'Bảo Linh', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - SƯ PHẠM UDCK (ID: 12)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(12, 'Long Nhân', 1, 'Thủ môn'),
(12, 'Bảo Khánh', 2, 'Hậu vệ'),
(12, 'Minh Sơn', 3, 'Hậu vệ'),
(12, 'Tuấn Hùng', 4, 'Hậu vệ'),
(12, 'Đức Thắng', 5, 'Tiền vệ'),
(12, 'Tâm Phác', 6, 'Tiền vệ'),
(12, 'Vinh Tường', 7, 'Tiền vệ'),
(12, 'Huy Lâm', 8, 'Tiền vệ'),
(12, 'Anh Vũ', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - QUẢNG TRỊ KD UDCK (ID: 13)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(13, 'Phúc Lâm', 1, 'Thủ môn'),
(13, 'Khánh Hoàng', 2, 'Hậu vệ'),
(13, 'Sơn Việt', 3, 'Hậu vệ'),
(13, 'Bảo Linh', 4, 'Hậu vệ'),
(13, 'Mạnh Tân', 5, 'Tiền vệ'),
(13, 'Hùng Anh', 6, 'Tiền vệ'),
(13, 'Tường Vy', 7, 'Tiền vệ'),
(13, 'Long Hải', 8, 'Tiền vệ'),
(13, 'Minh Khôi', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - CÔNG NGHỆ TT UDCK (ID: 14)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(14, 'Thắng Hải', 1, 'Thủ môn'),
(14, 'Quốc Huy', 2, 'Hậu vệ'),
(14, 'Anh Tuấn', 3, 'Hậu vệ'),
(14, 'Bảo Nhân', 4, 'Hậu vệ'),
(14, 'Đức Hùng', 5, 'Tiền vệ'),
(14, 'Tâm Kiên', 6, 'Tiền vệ'),
(14, 'Mạnh Tâm', 7, 'Tiền vệ'),
(14, 'Huy Phong', 8, 'Tiền vệ'),
(14, 'Vinh Hào', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - KẾ TOÁN UDCK (ID: 15)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(15, 'Hoàng Long', 1, 'Thủ môn'),
(15, 'Minh Phong', 2, 'Hậu vệ'),
(15, 'Anh Bảo', 3, 'Hậu vệ'),
(15, 'Tuấn Khánh', 4, 'Hậu vệ'),
(15, 'Hùng Đức', 5, 'Tiền vệ'),
(15, 'Tâm Hải', 6, 'Tiền vệ'),
(15, 'Sơn Minh', 7, 'Tiền vệ'),
(15, 'Bảo Tú', 8, 'Tiền vệ'),
(15, 'Việt Hùng', 9, 'Tiền đạo');

-- ============================================================================
-- 👥 CHÈN DỮ LIỆU CẦU THỦ - TIẾNG ANH UDCK (ID: 16)
-- ============================================================================
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES
(16, 'Lâm Hùng', 1, 'Thủ môn'),
(16, 'Khắc Long', 2, 'Hậu vệ'),
(16, 'Minh Tuấn', 3, 'Hậu vệ'),
(16, 'Đạt Phong', 4, 'Hậu vệ'),
(16, 'Tuấn Mạnh', 5, 'Tiền vệ'),
(16, 'Hải Đức', 6, 'Tiền vệ'),
(16, 'Tú Anh', 7, 'Tiền vệ'),
(16, 'Bảo Nhi', 8, 'Tiền vệ'),
(16, 'Thanh Tuấn', 9, 'Tiền đạo');

-- ============================================================================
-- 🏅 CHÈN DỮ LIỆU LỊCH SỬ GIẢI THƯỞNG - GIẢI PHƯƠNG
-- ============================================================================
INSERT INTO team_history1 (team_id, year, prize, type) VALUES
(1, '2025', 'Vô địch giải bóng đá vô địch Tỉnh Kon Tum', 'gold'),
(1, '2024', 'Hạng Nhì Cup Các CLB Mạnh Tây Nguyên', 'silver'),
(2, '2024', 'Vô địch Cup Các CLB Mạnh Tây Nguyên', 'gold'),
(3, '2024', 'Hạng Ba giải bóng đá vô địch Tỉnh Kon Tum', 'bronze'),
(4, '2023', 'Vô địch giải bóng đá phong trào Thành phố Kon Tum', 'gold'),
(5, '2022', 'Giải phong cách toàn tỉnh', 'bronze'),
(6, '2025', 'Hạng Nhì Giải bóng đá vô địch Phường', 'silver'),
(7, '2024', 'Hạng Ba Giải bóng đá phong trào', 'bronze'),
(8, '2023', 'Hạng Nhì Giải bóng đá vô địch Tỉnh', 'silver');

-- ============================================================================
-- 🏅 CHÈN DỮ LIỆU LỊCH SỬ GIẢI THƯỞNG - GIẢI SINH VIÊN
-- ============================================================================
INSERT INTO team_history1 (team_id, year, prize, type) VALUES
(9, '2025', 'Vô địch Giải Bóng Đá Sinh Viên UDCK', 'gold'),
(9, '2024', 'Hạng Nhì Giải Bóng Đá Sinh Viên', 'silver'),
(10, '2024', 'Hạng Ba Giải Bóng Đá Sinh Viên', 'bronze'),
(11, '2023', 'Vô địch Giải Bóng Đá Sinh Viên Tây Nguyên', 'gold'),
(12, '2022', 'Hạng Nhì Giải Bóng Đá Sinh Viên', 'silver'),
(13, '2025', 'Hạng Ba Cúp các CLB vùng Cao Nguyên', 'bronze'),
(14, '2024', 'Giải phong cách Giải Sinh Viên', 'gold'),
(15, '2023', 'Hạng Nhì Giải Bóng Đá Sinh Viên', 'silver'),
(16, '2025', 'Hạng Ba Giải Bóng Đá Sinh Viên', 'bronze');

-- ============================================================================
-- ✅ HOÀN THÀNH - Database đã sẵn sàng cho ứng dụng
-- ============================================================================
