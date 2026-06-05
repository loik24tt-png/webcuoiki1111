-- Database setup script for hệ thống quản lý giải đấu
-- Chạy câu lệnh này trong MySQL để setup database

-- ⚠️ Xóa database cũ và tạo mới (nếu cần reset data)
DROP DATABASE IF EXISTS hethongbongda;
CREATE DATABASE hethongbongda CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hethongbongda;

-- Tạo table users
CREATE TABLE users (
  id int(11) NOT NULL AUTO_INCREMENT,
  username varchar(50) NOT NULL UNIQUE,
  password varchar(255) NOT NULL,
  full_name varchar(100) DEFAULT NULL,
  role varchar(20) DEFAULT 'user' COMMENT 'user hoặc admin',
  created_at datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_username (username),
  KEY idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tạo table teams (cập nhật đầy đủ cho DoiBong.jsx & ChiTietDoi.jsx)
DROP TABLE IF EXISTS teams;
CREATE TABLE teams (
  id int(11) NOT NULL AUTO_INCREMENT,
  name varchar(100) NOT NULL,
  logo varchar(255) DEFAULT NULL,
  logo_type varchar(50) DEFAULT 'academy',
  coach varchar(100) DEFAULT NULL,
  stadium varchar(150) DEFAULT NULL,
  type_label varchar(100) DEFAULT NULL,
  matches int(11) DEFAULT 0,
  points int(11) DEFAULT 0,
  goals int(11) DEFAULT 0,
  conceded int(11) DEFAULT 0,
  form varchar(20) DEFAULT 'W-D-L',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_type_label` (`type_label`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo table players (Phục vụ ChiTietDoi.jsx)
DROP TABLE IF EXISTS players;
CREATE TABLE players (
  id int(11) NOT NULL AUTO_INCREMENT,
  team_id int(11) NOT NULL,
  name varchar(100) NOT NULL,
  shirt_number int(11) DEFAULT NULL,
  role varchar(50) DEFAULT 'Cầu thủ',
  bio text DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_players_team` FOREIGN KEY (`team_id`) 
    REFERENCES `teams` (`id`) ON DELETE CASCADE,
  KEY `idx_team_id` (`team_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo table team_history (Phục vụ ChiTietDoi.jsx)
DROP TABLE IF EXISTS team_history;
CREATE TABLE team_history (
  id int(11) NOT NULL AUTO_INCREMENT,
  team_id int(11) NOT NULL,
  year varchar(10) NOT NULL,
  prize varchar(150) NOT NULL,
  type varchar(20) DEFAULT 'gold',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_history_team` FOREIGN KEY (`team_id`) 
    REFERENCES `teams` (`id`) ON DELETE CASCADE,
  KEY `idx_team_id` (`team_id`),
  KEY `idx_year` (`year`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================================
-- 👥 BẢNG QUẢN LÝ ĐỘI BÓNG MỚI (Teams1) - CHI TIẾT ĐỘI & DANH SÁCH CẦU THỦ
-- ============================================================================
DROP TABLE IF EXISTS teams1;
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
-- 👥 BẢNG QUẢN LÝ CẦU THỦ (Players1) - CHI TIẾT ĐỘI
-- ============================================================================
DROP TABLE IF EXISTS players1;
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
-- 🏅 BẢNG LỊCH SỬ GIẢI THƯỞNG (Team History1)
-- ============================================================================
DROP TABLE IF EXISTS team_history1;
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

-- Tạo table matches
DROP TABLE IF EXISTS matches;
CREATE TABLE matches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  round VARCHAR(100),
  doi1 VARCHAR(255),
  doi2 VARCHAR(255),
  score VARCHAR(20) DEFAULT '0-0',
  date DATE,
  time TIME,
  scorers1 JSON,
  scorers2 JSON,
  assists1 JSON,
  assists2 JSON,
  cards1 JSON,
  cards2 JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo table matches1 (Lịch thi đấu - Match Schedule)
DROP TABLE IF EXISTS matches1;
CREATE TABLE matches1 (
    id VARCHAR(20) PRIMARY KEY,
    tournament_id VARCHAR(20) NOT NULL,
    round_name VARCHAR(50) NOT NULL,
    home_team VARCHAR(100) NOT NULL,
    away_team VARCHAR(100) NOT NULL,
    home_score INT DEFAULT NULL,
    away_score INT DEFAULT NULL,
    match_datetime DATETIME NOT NULL,
    status ENUM('SCHEDULED','LIVE','FINISHED') DEFAULT 'SCHEDULED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    KEY idx_tournament (tournament_id),
    KEY idx_status (status),
    KEY idx_datetime (match_datetime)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo table news (Tin tức cho TinTuc.jsx)
DROP TABLE IF EXISTS news;
CREATE TABLE news (
  id int(11) NOT NULL AUTO_INCREMENT,
  title varchar(255) NOT NULL,
  description longtext NOT NULL,
  image_url varchar(500) DEFAULT NULL,
  link_path varchar(255) DEFAULT NULL,
  tag varchar(20) DEFAULT 'NEW',
  category varchar(100) NOT NULL DEFAULT 'Tất cả',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_category` (`category`),
  KEY `idx_tag` (`tag`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo table breaking_news (Tin tức nóng)
DROP TABLE IF EXISTS breaking_news;
CREATE TABLE breaking_news (
  id int(11) NOT NULL AUTO_INCREMENT,
  content text NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert admin user với password đã hash: loicute / 123456
-- Hash: $2b$10$F9w.vvZopJ6.V9M.G9D1qOX2qZnHwWKZ7v8Y2KN1m3c0I6.0eoF7a
-- ⚠️ Chú ý: Đây là password được hash bằng bcrypt rounds=10
-- Trong thực tế, bạn nên tạo password mới sau khi đăng nhập

INSERT INTO users (username, password, full_name, role) 
VALUES (
  'loicute',
  '$2b$10$F9w.vvZopJ6.V9M.G9D1qOX2qZnHwWKZ7v8Y2KN1m3c0I6.0eoF7a',
  'Administrator',
  'admin'
);

-- ✅ Xác nhận admin account
-- SELECT * FROM users WHERE username = 'loicute';

-- ======================
-- INSERT DATA CHO: teams, players, team_history
-- ======================

-- ===== INSERT TEAMS (20 đội bóng) =====
INSERT INTO `teams` (`name`, `logo`, `logo_type`, `coach`, `stadium`, `type_label`, `matches`, `points`, `goals`, `conceded`, `form`) VALUES
('Trường Chinh FC', '/logobarca.jpg', 'academy', 'Nguyễn Văn Hùng', 'Sân vận động Phường Trường Chinh', 'Giải Vô Địch Phường', 5, 15, 14, 4, 'W-W-D'),
('Duy Tân FC', '/logo2.jpg', 'modern', 'Trần Minh Chiến', 'Sân mini Duy Tân', 'Giải Vô Địch Phường', 5, 13, 12, 5, 'W-W-L'),
('Ngô Mây FC', '/logoreal.jpg', 'warrior', 'Lê Hoàng Đức', 'Sân Phường Ngô Mây', 'Giải Vô Địch Phường', 5, 9, 6, 9, 'D-L-L'),
('Quang Trung FC', '/logoalitico.jpg', 'royal', 'Phạm Như Thuần', 'Sân Trung tâm Tỉnh', 'Giải Vô Địch Phường', 5, 11, 9, 8, 'W-D-D'),
('Lê Lợi FC', '/logoPSG.jpg', 'shield', 'Vũ Hồng Việt', 'Sân cỏ nhân tạo Lê Lợi', 'Giải Vô Địch Phường', 5, 3, 3, 11, 'L-L-L'),
('Nguyễn Trãi FC', '/logomc.jpg', 'star', 'Phan Thanh Hùng', 'Sân Phường Nguyễn Trãi', 'Giải Vô Địch Phường', 5, 12, 11, 6, 'W-W-L'),
('Thống Nhất FC', '/logochel.jpg', 'global', 'Nguyễn Đức Thắng', 'Sân KĐT Thống Nhất', 'Giải Vô Địch Phường', 5, 10, 10, 5, 'W-D-L'),
('Đặng Tất Đạt FC', '/logoliverpool.jpg', 'steel', 'Hồ Hoàng Nam', 'Sân bóng đá Đặng Tất Đạt', 'Giải Vô Địch Phường', 5, 8, 8, 10, 'D-L-L'),
('Quyết Thắng FC', '/logoarizona.jpg', 'wave', 'Vũ Hoàng Việt', 'Sân Quyết Thắng', 'Giải Vô Địch Phường', 5, 14, 13, 3, 'W-W-W'),
('Tây Nguyên FC', '/logobrazil.jpg', 'mountain', 'Đặng Hoàng Gia', 'Sân vận động Tây Nguyên', 'Giải Vô Địch Phường', 5, 11, 11, 7, 'W-D-L'),
('FC Lão Tướng U40', '/logo_lao_tuong.jpg', 'coffee', 'Nguyễn Thanh Sơn', 'Sân Phường Duy Tân', 'Giải Lão Tướng U40', 4, 9, 8, 6, 'W-D-L'),
('FC Sinh Viên Mở Rộng', '/logo_sinh_vien.jpg', 'forest', 'Lê Văn Anh', 'Sân Trung tâm Tỉnh', 'Giải Trẻ', 3, 7, 6, 3, 'W-W-L'),
('Phương Chiến FC', '/logo_phuong.jpg', 'academy', 'Trần Tuấn Anh', 'Sân Phường Phương', 'Giải Vô Địch Phường', 4, 10, 9, 4, 'W-W-D'),
('Học Sinh FC', '/logo_hoc_sinh.jpg', 'royal', 'Phạm Hồng Linh', 'Sân Trường THPT', 'Giải Trẻ', 3, 6, 5, 4, 'W-D-L'),
('Champions League FC', '/logo_champions.jpg', 'modern', 'Vũ Xuân Thắng', 'Sân Ngoại Giao', 'Giải Vô Địch Phường', 5, 12, 12, 5, 'W-W-D'),
('Pleiku United FC', '/logo_pleiku.jpg', 'shield', 'Nguyễn Duy Mạnh', 'Sân Pleiku', 'Giải Vô Địch Phường', 5, 9, 8, 7, 'D-W-L'),
('Gia Lai Warriors', '/logo_gia_lai.jpg', 'warrior', 'Đỗ Hoàng Tuấn', 'Sân Giải Phóng', 'Giải Vô Địch Phường', 4, 10, 10, 6, 'W-W-L'),
('Mekong Dragons', '/logo_mekong.jpg', 'global', 'Lý Hoàng Yên', 'Sân Tây Nguyên', 'Giải Vô Địch Phường', 3, 7, 7, 5, 'W-D-L'),
('Sao Vàng FC', '/logo_sao_vang.jpg', 'star', 'Ngô Thanh Bình', 'Sân Ngô Sỹ Liên', 'Giải Vô Địch Phường', 5, 11, 11, 8, 'W-D-D'),
('Ngọn Lửa FC', '/logo_ngon_lua.jpg', 'coffee', 'Bùi Văn Tiến', 'Sân Công Viên', 'Giải Lão Tướng U40', 3, 8, 7, 5, 'W-D-L');

-- ===== INSERT PLAYERS =====
-- Đội 1: Trường Chinh FC
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(1, 'Hoàng Anh (C)', 10, 'Tiền đạo', 'Đội trưởng, kinh nghiệm 8 năm'),
(1, 'Tiến Đạt', 7, 'Tiền vệ', 'Tiền vệ cánh trái'),
(1, 'Văn Đức', 5, 'Hậu vệ', 'Hậu vệ phòng ngự'),
(1, 'Nguyễn Văn Anh', 1, 'Thủ môn', 'Thủ môn chính'),
(1, 'Trần Minh Bảo', 3, 'Hậu vệ', 'Hậu vệ trái'),
(1, 'Lê Hoàng Cường', 6, 'Tiền vệ', 'Tiền vệ phòng ngự'),
(1, 'Phạm Thành Long', 11, 'Tiền đạo', 'Tiền đạo cánh phải'),
(1, 'Vũ Hoàng Nam', 8, 'Tiền vệ', 'Tiền vệ trung tâm'),
(1, 'Đặng Phan Đăng', 2, 'Hậu vệ', 'Hậu vệ phải');

-- Đội 2: Duy Tân FC
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(2, 'Quốc Bảo', 10, 'Tiền đạo'),
(2, 'Minh Tú', 7, 'Tiền vệ'),
(2, 'Tuấn Hải', 5, 'Hậu vệ'),
(2, 'Phạm Hải Dương', 1, 'Thủ môn'),
(2, 'Hoàng Anh Duy', 3, 'Hậu vệ'),
(2, 'Võ Tiến Danh', 6, 'Tiền vệ'),
(2, 'Nguyễn Đình Trọng', 11, 'Tiền đạo'),
(2, 'Bùi Duy Mạnh', 8, 'Tiền vệ'),
(2, 'Lê Văn Xuân', 2, 'Hậu vệ');

-- Đội 3: Ngô Mây FC
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(3, 'Đức Thắng', 10, 'Tiền đạo'),
(3, 'Văn Thanh', 7, 'Tiền vệ'),
(3, 'Bùi Xuân Hiếu', 5, 'Hậu vệ'),
(3, 'Đỗ Hoài Nam', 1, 'Thủ môn'),
(3, 'Lý Gia Kiệt', 3, 'Hậu vệ'),
(3, 'Trần Đình Khương', 6, 'Tiền vệ'),
(3, 'Nguyễn Văn Toàn', 11, 'Tiền đạo'),
(3, 'Phạm Đức Huy', 2, 'Hậu vệ');

-- Đội 4-6: Các đội khác
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(4, 'Thành Lương', 10, 'Tiền đạo'),
(4, 'Xuân Trường', 6, 'Tiền vệ'),
(4, 'Nguyễn Triệu Vỹ', 5, 'Hậu vệ'),
(4, 'Phan Văn Phong', 1, 'Thủ môn'),
(5, 'Văn Quyết', 10, 'Tiền đạo'),
(5, 'Duy Mạnh', 5, 'Hậu vệ'),
(5, 'Trần Thanh Tâm', 6, 'Tiền vệ'),
(5, 'Lê Hữu Đức', 1, 'Thủ môn'),
(6, 'Hùng Dũng', 10, 'Tiền đạo'),
(6, 'Ngọc Hải', 5, 'Hậu vệ'),
(6, 'Võ Hoàng Yến', 7, 'Tiền vệ'),
(6, 'Phạm Minh Thái', 6, 'Tiền vệ');

-- ===== INSERT TEAM_HISTORY =====
INSERT INTO `team_history` (`team_id`, `year`, `prize`, `type`) VALUES
(1, '2025', 'Vô địch giải bóng đá vô địch Tỉnh Kon Tum', 'gold'),
(1, '2024', 'Hạng Ba giải phong trào toàn tỉnh', 'bronze'),
(2, '2024', 'Vô địch Cup Các CLB Mạnh Tây Nguyên', 'gold'),
(2, '2023', 'Hạng Hai giải bóng đá phong trào', 'silver'),
(3, '2024', 'Hạng Ba giải bóng đá vô địch Tỉnh Kon Tum', 'bronze'),
(4, '2023', 'Vô địch giải bóng đá phong trào Thành phố Kon Tum', 'gold'),
(5, '2022', 'Giải phong cách toàn tỉnh', 'bronze'),
(6, '2025', 'Hạng Ba Cúp các CLB vùng Cao Nguyên', 'bronze'),
(7, '2025', 'Hạng Hai giải bóng đá phong trào', 'silver'),
(9, '2024', 'Vô địch Cúp Bóng Đá Phong Trào', 'gold'),
(10, '2023', 'Vô địch giải Tây Nguyên', 'gold');

-- Insert sample matches with JSON data for scorers, assists, and cards
INSERT INTO matches (round, doi1, doi2, score, date, time, scorers1, scorers2, assists1, assists2, cards1, cards2)
VALUES 
(
  'Vòng 1',
  'FC Barcelona',
  'Real Madrid',
  '3-2',
  '2026-05-15',
  '20:00',
  '["Messi", "Suarez", "Alba"]',
  '["Ronaldo", "Benzema"]',
  '["Xavi", "Busquets"]',
  '["Modric", "Kroos"]',
  '[{"player": "Pique", "type": "yellow"}]',
  '[{"player": "Ramos", "type": "yellow"}]'
),
(
  'Vòng 2',
  'Atletico Madrid',
  'Valencia',
  '2-1',
  '2026-05-16',
  '19:00',
  '["Griezmann", "Costa"]',
  '["Parejo"]',
  '["Koke", "Savic"]',
  '["Gomes"]',
  '[{"player": "Godin", "type": "yellow"}, {"player": "Arias", "type": "yellow"}]',
  '[{"player": "Nani", "type": "yellow"}]'
),
(
  'Vòng 2',
  'Sevilla',
  'Athletic Bilbao',
  '1-1',
  '2026-05-16',
  '18:00',
  '["Ben Yedder"]',
  '["Aduriz"]',
  '["Navas"]',
  '["Susaeta"]',
  '[]',
  '[{"player": "De Marcos", "type": "red"}]'
),
(
  'Vòng 3',
  'Real Madrid',
  'Valencia',
  '4-0',
  '2026-05-17',
  '21:00',
  '["Ronaldo", "Benzema", "Bale", "Ronaldo"]',
  '[]',
  '["Kroos", "Modric", "Xavi"]',
  '[]',
  '[]',
  '[{"player": "Gaya", "type": "yellow"}, {"player": "Costa", "type": "yellow"}]'
),
(
  'Vòng 4',
  'FC Barcelona',
  'Atletico Madrid',
  '2-1',
  '2026-05-18',
  '20:30',
  '["Messi", "Suarez"]',
  '["Griezmann"]',
  '["Xavi", "Neymar"]',
  '["Koke"]',
  '[{"player": "Busquets", "type": "yellow"}]',
  '[{"player": "Costa", "type": "red"}, {"player": "Savic", "type": "yellow"}]'
),
(
  'Vòng 5',
  'Real Sociedad',
  'Sevilla',
  '0-2',
  '2026-05-19',
  '19:00',
  '[]',
  '["Ben Yedder", "Navas"]',
  '[]',
  '["Banega", "N. Vietto"]',
  '[{"player": "Elustondo", "type": "yellow"}]',
  '[{"player": "Escudero", "type": "yellow"}]'
);

-- ======================
-- INSERT DATA CHO: teams1, players1, team_history1
-- ======================

-- ===== INSERT TEAMS1 (10 đội bóng chi tiết) =====
INSERT INTO `teams1` (`name`, `coach`, `stadium`, `logo`, `logo_type`, `type_label`, `tournament_type`, `matches`, `goals`, `conceded`, `points`, `form`) VALUES
('Trường Chinh FC', 'Nguyễn Văn Hùng', 'Sân vận động Phường Trường Chinh', '/logobarca.jpg', 'academy', 'Giải Vô Địch Phường', 'phuong', 5, 14, 4, 15, 'W-W-D'),
('Duy Tân FC', 'Trần Minh Chiến', 'Sân mini Duy Tân', '/logo2.jpg', 'modern', 'Giải Vô Địch Phường', 'phuong', 5, 12, 5, 13, 'W-W-L'),
('Quyết Thắng FC', 'Vũ Hoàng Việt', 'Sân Quyết Thắng', '/logoarizona.jpg', 'wave', 'Giải Vô Địch Phường', 'phuong', 5, 13, 3, 14, 'W-W-W'),
('Ngô Mây FC', 'Lê Hoàng Đức', 'Sân Phường Ngô Mây', '/logoreal.jpg', 'warrior', 'Giải Vô Địch Phường', 'phuong', 5, 6, 9, 9, 'D-L-L'),
('Nguyễn Trãi FC', 'Phan Thanh Hùng', 'Sân Phường Nguyễn Trãi', '/logomc.jpg', 'star', 'Giải Vô Địch Phường', 'phuong', 5, 11, 6, 12, 'W-W-L'),
('FC Lão Tướng U40', 'Nguyễn Thanh Sơn', 'Sân Phường Duy Tân', '/logo_lao_tuong.jpg', 'coffee', 'Giải Lão Tướng U40', 'sinhvien', 4, 8, 6, 9, 'W-D-L'),
('FC Sinh Viên Mở Rộng', 'Lê Văn Anh', 'Sân Trung tâm Tỉnh', '/logo_sinh_vien.jpg', 'forest', 'Giải Trẻ', 'sinhvien', 3, 6, 3, 7, 'W-W-L'),
('Thống Nhất FC', 'Nguyễn Đức Thắng', 'Sân KĐT Thống Nhất', '/logochel.jpg', 'global', 'Giải Vô Địch Phường', 'phuong', 5, 10, 5, 10, 'W-D-L'),
('Quang Trung FC', 'Phạm Như Thuần', 'Sân Trung tâm Tỉnh', '/logoalitico.jpg', 'royal', 'Giải Vô Địch Phường', 'phuong', 5, 9, 8, 11, 'W-D-D'),
('Gia Lai Warriors', 'Đỗ Hoàng Tuấn', 'Sân Giải Phóng', '/logo_gia_lai.jpg', 'warrior', 'Giải Vô Địch Phường', 'phuong', 4, 10, 6, 10, 'W-W-L');

-- ===== INSERT PLAYERS1 (CẦU THỦ CHI TIẾT) =====
-- Đội 1: Trường Chinh FC (9 cầu thủ)
INSERT INTO `players1` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(1, 'Hoàng Anh', 10, 'Tiền đạo', 'Đội trưởng, kinh nghiệm 8 năm, ghi được 5 bàn mùa này'),
(1, 'Tiến Đạt', 7, 'Tiền vệ', 'Tiền vệ cánh trái, tốc độ cao, hỗ trợ tấn công'),
(1, 'Văn Đức', 5, 'Hậu vệ', 'Hậu vệ phòng ngự, phòng chặn tốt, kinh nghiệm'),
(1, 'Nguyễn Văn Anh', 1, 'Thủ môn', 'Thủ môn chính, phản xạ nhanh'),
(1, 'Trần Minh Bảo', 3, 'Hậu vệ', 'Hậu vệ trái, tấn công hỗ trợ'),
(1, 'Lê Hoàng Cường', 6, 'Tiền vệ', 'Tiền vệ phòng ngự, phòng chặn cứng'),
(1, 'Phạm Thành Long', 11, 'Tiền đạo', 'Tiền đạo cánh phải, kỹ thuật tốt'),
(1, 'Vũ Hoàng Nam', 8, 'Tiền vệ', 'Tiền vệ trung tâm, tổ chức tấn công'),
(1, 'Đặng Phan Đăng', 2, 'Hậu vệ', 'Hậu vệ phải, tốc độ tốt');

-- Đội 2: Duy Tân FC (9 cầu thủ)
INSERT INTO `players1` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(2, 'Quốc Bảo', 10, 'Tiền đạo', 'Tiền đạo chính, ghi 4 bàn'),
(2, 'Minh Tú', 7, 'Tiền vệ', 'Tiền vệ cánh trái'),
(2, 'Tuấn Hải', 5, 'Hậu vệ', 'Hậu vệ chắc chắn'),
(2, 'Phạm Hải Dương', 1, 'Thủ môn', 'Thủ môn dự bị'),
(2, 'Hoàng Anh Duy', 3, 'Hậu vệ', 'Hậu vệ trái'),
(2, 'Võ Tiến Danh', 6, 'Tiền vệ', 'Tiền vệ phòng ngự'),
(2, 'Nguyễn Đình Trọng', 11, 'Tiền đạo', 'Tiền đạo cánh phải'),
(2, 'Bùi Duy Mạnh', 8, 'Tiền vệ', 'Tiền vệ trung tâm'),
(2, 'Lê Văn Xuân', 2, 'Hậu vệ', 'Hậu vệ phải');

-- Đội 3: Quyết Thắng FC (9 cầu thủ)
INSERT INTO `players1` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(3, 'Hải Anh', 10, 'Tiền đạo', 'Tiền đạo chính, 6 bàn/mùa'),
(3, 'Tuấn Hùng', 7, 'Tiền vệ', 'Tiền vệ cánh trái tấn công'),
(3, 'Mạnh Hải', 5, 'Hậu vệ', 'Hậu vệ phòng ngự'),
(3, 'Dũng Anh', 1, 'Thủ môn', 'Thủ môn chính'),
(3, 'Quý Long', 3, 'Hậu vệ', 'Hậu vệ trái'),
(3, 'Thanh Hùng', 6, 'Tiền vệ', 'Tiền vệ phòng ngự'),
(3, 'Văn Sơn', 11, 'Tiền đạo', 'Tiền đạo cánh phải'),
(3, 'Hoàng Dương', 8, 'Tiền vệ', 'Tiền vệ trung tâm'),
(3, 'Tiến Minh', 2, 'Hậu vệ', 'Hậu vệ phải');

-- Đội 4-10: Các đội khác (3-4 cầu thủ mỗi đội)
INSERT INTO `players1` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(4, 'Đức Thắng', 10, 'Tiền đạo', 'Tiền đạo'),
(4, 'Văn Thanh', 7, 'Tiền vệ', 'Tiền vệ'),
(4, 'Đỗ Nam', 1, 'Thủ môn', 'Thủ môn'),
(5, 'Hùng Dũng', 10, 'Tiền đạo', 'Tiền đạo'),
(5, 'Ngọc Hải', 5, 'Hậu vệ', 'Hậu vệ'),
(5, 'Minh Thái', 6, 'Tiền vệ', 'Tiền vệ'),
(6, 'Anh Tú', 10, 'Tiền đạo', 'Tiền đạo lão tướng'),
(6, 'Minh Quân', 5, 'Hậu vệ', 'Hậu vệ'),
(6, 'Tuấn Khanh', 1, 'Thủ môn', 'Thủ môn'),
(7, 'Dương Anh', 10, 'Tiền đạo', 'Tiền đạo trẻ'),
(7, 'Bảo Nam', 7, 'Tiền vệ', 'Tiền vệ'),
(7, 'Long Việt', 1, 'Thủ môn', 'Thủ môn'),
(8, 'Hoài Trung', 10, 'Tiền đạo', 'Tiền đạo'),
(8, 'Nam Phong', 5, 'Hậu vệ', 'Hậu vệ'),
(8, 'Tân Huy', 1, 'Thủ môn', 'Thủ môn'),
(9, 'Thắng Lợi', 10, 'Tiền đạo', 'Tiền đạo'),
(9, 'Hải Minh', 5, 'Hậu vệ', 'Hậu vệ'),
(9, 'Quyết Chiến', 1, 'Thủ môn', 'Thủ môn'),
(10, 'Tuấn Anh', 10, 'Tiền đạo', 'Tiền đạo'),
(10, 'Minh Hải', 5, 'Hậu vệ', 'Hậu vệ'),
(10, 'Khanh Linh', 1, 'Thủ môn', 'Thủ môn');

-- ===== INSERT TEAM_HISTORY1 (LỊCH SỬ GIẢI THƯỞNG) =====
INSERT INTO `team_history1` (`team_id`, `year`, `prize`, `type`) VALUES
(1, '2025', 'Vô địch giải bóng đá vô địch Tỉnh Kon Tum', 'gold'),
(1, '2024', 'Hạng Ba giải phong trào toàn tỉnh', 'bronze'),
(2, '2024', 'Vô địch Cup Các CLB Mạnh Tây Nguyên', 'gold'),
(2, '2023', 'Hạng Hai giải bóng đá phong trào', 'silver'),
(3, '2025', 'Vô địch Cup Bóng Đá Phong Trào', 'gold'),
(3, '2024', 'Hạng Ba giải bóng đá vô địch Tỉnh Kon Tum', 'bronze'),
(4, '2023', 'Vô địch giải bóng đá phong trào Thành phố Kon Tum', 'gold'),
(5, '2024', 'Hạng Hai Cup Tây Nguyên', 'silver'),
(6, '2025', 'Hạng Ba Cúp các CLB vùng Cao Nguyên', 'bronze'),
(7, '2024', 'Hạng Hai giải bóng đá U23', 'silver'),
(8, '2023', 'Hạng Ba giải Tỉnh', 'bronze'),
(9, '2025', 'Hạng Hai Cup Vùng', 'silver'),
(10, '2023', 'Vô địch giải Giải Phóng', 'gold');

-- ======================
-- TOURNAMENT REGISTRATION TABLES
-- ======================

-- 1. TẠO LẠI BẢNG ĐĂNG KÝ
DROP TABLE IF EXISTS `tournament_players`;
DROP TABLE IF EXISTS `tournament_registrations`;

CREATE TABLE `tournament_registrations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `tournament_type` varchar(20) NOT NULL,
  `team_name` varchar(100) NOT NULL,
  `representative` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `member_count` int(11) NOT NULL,
  `rep_identity_card` varchar(20) DEFAULT NULL,
  `rep_birth_date` date DEFAULT NULL,
  `logo_url` varchar(500) DEFAULT NULL,
  `status` enum('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
  `registration_date` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. TẠO LẠI BẢNG CẦU THỦ
CREATE TABLE `tournament_players` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `registration_id` int(11) NOT NULL,
  `player_name` varchar(100) NOT NULL,
  `shirt_number` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_players_registration` FOREIGN KEY (`registration_id`) REFERENCES `tournament_registrations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ======================
-- SAMPLE NEWS DATA
-- ======================

-- Insert sample news
INSERT INTO news (title, description, image_url, category, link_path) VALUES
('Giải Vô Địch Phường Diễn Ra Thành Công', 'Giải bóng đá vô địch phường năm nay diễn ra với sự tham gia của 20 đội bóng, với những trận đấu hấp dẫn và kết quả sít sao.', '/news1.jpg', 'Giải Vô Địch Phường', '/news/giai-vo-dich-phuong'),
('Trường Chinh FC Vô Địch Giải Sân 5', 'Đội Trường Chinh FC đã giành chiến thắng 3-2 trước đội Duy Tân FC trong trận chung kết giải sân 5 tại sân vận động Phường Trường Chinh.', '/news2.jpg', 'Giải Sân 5', '/news/truong-chinh-vo-dich'),
('Các Cầu Thủ Trẻ Tỏa Sáng Ở Giải Trẻ', 'Giải bóng đá cho các cầu thủ trẻ năm nay chứng kiến những tiềm năng mới với những bàn thắng ấn tượng và kỹ năng tốt.', '/news3.jpg', 'Giải Trẻ', '/news/cau-thu-tre-toa-sang'),
('Giải Lão Tướng U40 Tạo Sức Hút Lớn', 'Giải bóng đá cho các cầu thủ lão tướng U40 vẫn duy trì được lượng người tham gia lớn với tinh thần thể thao cao.', '/news4.jpg', 'Giải Lão Tướng', '/news/giai-lao-tuong-u40');

-- Insert sample breaking news
INSERT INTO breaking_news (content) VALUES
('<strong>[NÓNG]:</strong> Vua phá lưới giải Phường Quyết Thắng bất ngờ dính chấn thương, khả năng cao vắng mặt trận Chung kết.'),
('FC Quang Trung bổ sung ngoại binh chất lượng từ Pleiku ngay trước giờ khóa sổ đăng ký cầu thủ.'),
('Ban tổ chức thông báo thay đổi khung giờ đá loạt trận Chủ Nhật do điều kiện thời tiết nắng nóng.');

