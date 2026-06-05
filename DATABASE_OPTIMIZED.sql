-- =====================================================================
-- DATABASE SCHEMA PHỤC VỤ CHÍNH CHO: DoiBong.jsx & ChiTietDoi.jsx
-- =====================================================================

-- =====================================================================
-- 1. BẢNG NGƯỜI DÙNG (Users)
-- =====================================================================
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL,
  `full_name` varchar(100) DEFAULT NULL,
  `role` varchar(20) DEFAULT 'user',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_username` (`username`),
  KEY `idx_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `users` (`username`, `password`, `full_name`, `role`) 
VALUES ('loicute', '123456', 'Administrator', 'admin');

-- =====================================================================
-- 2. BẢNG ĐỘI BÓNG (Teams) - CHỦ YẾU CHO DoiBong.jsx & ChiTietDoi.jsx
-- =====================================================================
DROP TABLE IF EXISTS `teams`;
CREATE TABLE `teams` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `logo_type` varchar(50) DEFAULT 'academy',
  `coach` varchar(100) DEFAULT NULL,
  `stadium` varchar(150) DEFAULT NULL,
  `type_label` varchar(100) DEFAULT NULL,
  `matches` int(11) DEFAULT 0,
  `points` int(11) DEFAULT 0,
  `goals` int(11) DEFAULT 0,
  `conceded` int(11) DEFAULT 0,
  `form` varchar(20) DEFAULT 'W-D-L',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_type_label` (`type_label`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- DỮ LIỆU GIẢ CHO TEAMS (20 đội bóng)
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

-- =====================================================================
-- 3. BẢNG CẦU THỦ (Players) - CHỦ YẾU CHO ChiTietDoi.jsx
-- =====================================================================
DROP TABLE IF EXISTS `players`;
CREATE TABLE `players` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `team_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `shirt_number` int(11) DEFAULT NULL,
  `role` varchar(50) DEFAULT 'Cầu thủ',
  `bio` text DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_players_team` FOREIGN KEY (`team_id`) 
    REFERENCES `teams` (`id`) ON DELETE CASCADE,
  KEY `idx_team_id` (`team_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- DỮ LIỆU CẦU THỦ CHO ĐỘI 1 (Trường Chinh FC)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(1, 'Hoàng Anh (C)', 10, 'Tiền đạo'),
(1, 'Tiến Đạt', 7, 'Tiền vệ'),
(1, 'Văn Đức', 5, 'Hậu vệ'),
(1, 'Nguyễn Văn Anh', 1, 'Thủ môn'),
(1, 'Trần Minh Bảo', 3, 'Hậu vệ'),
(1, 'Lê Hoàng Cường', 6, 'Tiền vệ'),
(1, 'Phạm Thành Long', 11, 'Tiền đạo'),
(1, 'Vũ Hoàng Nam', 8, 'Tiền vệ'),
(1, 'Đặng Phan Đăng', 2, 'Hậu vệ');

-- DỮ LIỆU CẦU THỦ CHO ĐỘI 2 (Duy Tân FC)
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

-- DỮ LIỆU CẦU THỦ CHO ĐỘI 3 (Ngô Mây FC)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(3, 'Đức Thắng', 10, 'Tiền đạo'),
(3, 'Văn Thanh', 7, 'Tiền vệ'),
(3, 'Bùi Xuân Hiếu', 5, 'Hậu vệ'),
(3, 'Đỗ Hoài Nam', 1, 'Thủ môn'),
(3, 'Lý Gia Kiệt', 3, 'Hậu vệ'),
(3, 'Trần Đình Khương', 6, 'Tiền vệ'),
(3, 'Nguyễn Văn Toàn', 11, 'Tiền đạo'),
(3, 'Phạm Đức Huy', 2, 'Hậu vệ');

-- DỮ LIỆU CẦU THỦ CHO CÁC ĐỘI KHÁC
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(4, 'Thành Lương', 10, 'Tiền đạo'),
(4, 'Xuân Trường', 6, 'Tiền vệ'),
(4, 'Nguyễn Triệu Vỹ', 5, 'Hậu vệ'),
(4, 'Phan Văn Phong', 1, 'Thủ môn'),
(4, 'Vũ Hoàng Gia', 3, 'Hậu vệ'),
(5, 'Văn Quyết', 10, 'Tiền đạo'),
(5, 'Duy Mạnh', 5, 'Hậu vệ'),
(5, 'Trần Thanh Tâm', 6, 'Tiền vệ'),
(5, 'Lê Hữu Đức', 1, 'Thủ môn'),
(6, 'Hùng Dũng', 10, 'Tiền đạo'),
(6, 'Ngọc Hải', 5, 'Hậu vệ'),
(6, 'Võ Hoàng Yến', 7, 'Tiền vệ'),
(6, 'Phạm Minh Thái', 6, 'Tiền vệ');

-- =====================================================================
-- 4. BẢNG LỊCH SỬ GIẢI THƯỞNG (Team History) - CHỦ YẾU CHO ChiTietDoi.jsx
-- =====================================================================
DROP TABLE IF EXISTS `team_history`;
CREATE TABLE `team_history` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `team_id` int(11) NOT NULL,
  `year` varchar(10) NOT NULL,
  `prize` varchar(150) NOT NULL,
  `type` varchar(20) DEFAULT 'gold',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_history_team` FOREIGN KEY (`team_id`) 
    REFERENCES `teams` (`id`) ON DELETE CASCADE,
  KEY `idx_team_id` (`team_id`),
  KEY `idx_year` (`year`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- DỮ LIỆU GIẢI THƯỞNG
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

-- =====================================================================
-- 5. BẢNG LỊCH THI ĐẤU (Matches)
-- =====================================================================
DROP TABLE IF EXISTS `matches1`;
CREATE TABLE `matches1` (
  `id` VARCHAR(20) PRIMARY KEY,
  `tournament_id` VARCHAR(20) NOT NULL,
  `round_name` VARCHAR(50) NOT NULL,
  `home_team` VARCHAR(100) NOT NULL,
  `away_team` VARCHAR(100) NOT NULL,
  `home_score` INT DEFAULT NULL,
  `away_score` INT DEFAULT NULL,
  `match_datetime` DATETIME NOT NULL,
  `status` ENUM('SCHEDULED','LIVE','FINISHED') DEFAULT 'SCHEDULED',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY `idx_tournament` (`tournament_id`),
  KEY `idx_status` (`status`),
  KEY `idx_datetime` (`match_datetime`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================================
-- 6. BẢNG SỰ KIỆN TRONG TRẬN (Match Events)
-- =====================================================================
DROP TABLE IF EXISTS `match_events`;
CREATE TABLE `match_events` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `match_id` int(11) DEFAULT NULL,
  `player_name` varchar(100) NOT NULL,
  `team_name` varchar(100) DEFAULT NULL,
  `event_type` varchar(20) NOT NULL,
  `minute` int(11) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_match_id` (`match_id`),
  KEY `idx_event_type` (`event_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================================
-- 7. BẢNG ĐĂNG KÝ GIẢI ĐẤU (Tournament Registrations)
-- =====================================================================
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
  PRIMARY KEY (`id`),
  KEY `idx_tournament_type` (`tournament_type`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `tournament_players` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `registration_id` int(11) NOT NULL,
  `player_name` varchar(100) NOT NULL,
  `shirt_number` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_players_registration` FOREIGN KEY (`registration_id`) 
    REFERENCES `tournament_registrations` (`id`) ON DELETE CASCADE,
  KEY `idx_registration_id` (`registration_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================================
-- 8. BẢNG TIN TỨC (News)
-- =====================================================================
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `link_path` varchar(50) DEFAULT NULL,
  `tag` varchar(20) DEFAULT 'NEW',
  `category` varchar(50) NOT NULL DEFAULT 'Tất cả',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_category` (`category`),
  KEY `idx_tag` (`tag`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `news` (`title`, `description`, `image_url`, `link_path`, `tag`, `category`) VALUES
('Chung Kết Cúp Các Phường Toàn Thành Phố', 'Trận derby nảy lửa giữa Phường Quyết Thắng và Phường Thống Nhất tranh ngôi vương.', '/truong.jpg', '/tintuc-truong', 'HOT', 'Giải Sân 5'),
('Khai Mạc Giải Bóng Đá Lão Tướng U40 Kon Tum', 'Sự trở lại của các huyền thoại sân phủi một thời, hứa hẹn những trận cầu đầy kỹ thuật.', '/phuong.jpg', '/tintuc-phuong', 'NEW', 'Giải Lão Tướng'),
('Vòng Bảng Giải Học Sinh - Sinh Viên Mở Rộng', 'Những cơn mưa bàn thắng và sự bùng nổ của các tài năng trẻ ngay lượt trận đầu tiên.', '/sinhvien.jpg', '/tintuc-c1', 'TRENDING', 'Giải Trẻ');

-- =====================================================================
-- 9. BẢNG TIN NÓNG (Breaking News)
-- =====================================================================
DROP TABLE IF EXISTS `breaking_news`;
CREATE TABLE `breaking_news` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `content` text NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `breaking_news` (`content`) VALUES
('<strong>[NÓNG]:</strong> Vua phá lưới giải Phường Quyết Thắng bất ngờ dính chấn thương, khả năng cao vắng mặt trận Chung kết.'),
('FC Quang Trung bổ sung ngoại binh chất lượng từ Pleiku ngay trước giờ khóa sổ đăng ký cầu thủ.'),
('Ban tổ chức thông báo thay đổi khung giờ đá loạt trận Chủ Nhật do điều kiện thời tiết nắng nóng.');

-- =====================================================================
-- DONE! Database schema đã sẵn sàng cho DoiBong.jsx & ChiTietDoi.jsx
-- =====================================================================
