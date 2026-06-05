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

INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Trường Chinh FC', 'Nguyễn Văn Hùng', 'Sân vận động Phường Trường Chinh', '/logobarca.jpg', 'academy', 'Giải Vô Địch Phường', 'phuong', 5, 14, 4, 13, 'W-W-D');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Duy Tân FC', 'Trần Minh Chiến', 'Sân mini Duy Tân', '/logo2.jpg', 'modern', 'Giải Vô Địch Phường', 'phuong', 5, 12, 5, 12, 'W-L-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Ngô Mây FC', 'Lê Hoàng Đức', 'Sân Phường Ngô Mây', '/logoreal.jpg', 'warrior', 'Giải Vô Địch Phường', 'phuong', 5, 6, 9, 5, 'D-D-L');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Quang Trung FC', 'Phạm Như Thuần', 'Sân Trung tâm Tỉnh', '/logoalitico.jpg', 'royal', 'Giải Vô Địch Phường', 'phuong', 5, 9, 8, 9, 'L-W-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Lê Lợi FC', 'Vũ Hồng Việt', 'Sân cỏ nhân tạo Lê Lợi', '/logoPSG.jpg', 'shield', 'Giải Vô Địch Phường', 'phuong', 5, 3, 11, 2, 'L-L-D');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Nguyễn Trãi FC', 'Phan Thanh Hùng', 'Sân Phường Nguyễn Trãi', '/logomc.jpg', 'star', 'Giải Vô Địch Phường', 'phuong', 5, 11, 6, 11, 'W-D-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Thống Nhất FC', 'Nguyễn Đức Thắng', 'Sân KĐT Thống Nhất', '/logochel.jpg', 'global', 'Giải Vô Địch Phường', 'phuong', 5, 10, 5, 10, 'W-W-L');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Trần Hưng Đạo FC', 'Hoàng Xuân Vinh', 'Sân Phường Trần Hưng Đạo', '/logoarsenal.jpg', 'steel', 'Giải Vô Địch Phường', 'phuong', 5, 8, 7, 8, 'D-W-D');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Kinh Tế UDCK', 'Phạm Anh Tuấn', 'Sân Đại học UDCK', '/logobayern.jpg', 'royal', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 15, 3, 12, 'W-W-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Kỹ Thuật UDCK', 'Trần Khoa Học', 'Sân tập Kỹ Thuật', '/logotot.jpg', 'steel', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 12, 6, 9, 'W-L-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Luật Học UDCK', 'Võ Pháp Luật', 'Sân Luật UDCK', '/logonew.jpg', 'shield', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 8, 10, 5, 'D-W-L');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Sư Phạm UDCK', 'Lê Giáo Dục', 'Sân Sư Phạm', '/logoliver.jpg', 'academy', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 7, 12, 4, 'L-D-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Quảng Trị KD UDCK', 'Nguyễn Thương Mại', 'Sân KD UDCK', '/logoroma.jpg', 'coffee', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 10, 8, 9, 'W-W-L');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Công Nghệ TT UDCK', 'Tạ Công Nghệ', 'Sân Công Nghệ', '/logointer.jpg', 'forest', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 5, 14, 2, 'L-D-L');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Kế Toán UDCK', 'Phạm Kế Toán', 'Sân Kế Toán', '/logoacm.jpg', 'global', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 9, 11, 4, 'D-L-W');
INSERT INTO teams1 (name, coach, stadium, logo, logo_type, type_label, tournament_type, matches, goals, conceded, points, form) VALUES ('Tiếng Anh UDCK', 'Tố Ngôn Ngữ', 'Sân Tiếng Anh', '/logojuve.jpg', 'mountain', 'Giải Bóng Đá Sinh Viên', 'sinhvien', 4, 11, 7, 8, 'W-D-D');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Hoàng Anh', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Tiến Đạt', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Văn Đức', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Nguyễn Văn Anh', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Trần Minh Bảo', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Lê Hoàng Cường', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Phạm Thành Long', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Vũ Hoàng Nam', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (1, 'Đặng Phan Đăng', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Minh Tuấn', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Huy Hoàng', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Quốc Bảo', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Anh Tài', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Trí Đức', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Hải Minh', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Vinh Phát', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Công Luận', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (2, 'Tú Anh', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Thanh Hải', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Đình Hùng', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Chí Bình', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Sơn Minh', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Phong Long', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Kiên Cương', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Hùng Tùng', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Tâm Đức', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (3, 'Anh Huy', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Lâm Anh', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Khắc Hùng', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Minh Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Đạt Phong', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Tuấn Mạnh', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Hải Đức', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Tú Anh', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Bảo Nhi', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (4, 'Thanh Tuấn', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Hùng Vương', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Lực Cương', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Văn Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Huy Hiệp', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Minh Tiến', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Cường Thạo', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Tâm Chính', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Mạnh Quyết', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (5, 'Bảo Linh', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Long Nhân', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Bảo Khánh', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Minh Sơn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Tuấn Hùng', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Đức Thắng', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Tâm Phác', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Vinh Tường', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Huy Lâm', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (6, 'Anh Vũ', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Phúc Lâm', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Khánh Hoàng', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Sơn Việt', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Bảo Linh', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Mạnh Tân', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Hùng Anh', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Tường Vy', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Long Hải', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (7, 'Minh Khôi', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Thắng Hải', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Quốc Huy', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Anh Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Bảo Nhân', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Đức Hùng', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Tâm Kiên', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Mạnh Tâm', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Huy Phong', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (8, 'Vinh Hào', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Hoàng Long', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Minh Phong', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Anh Bảo', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Tuấn Khánh', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Hùng Đức', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Tâm Hải', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Sơn Minh', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Bảo Tú', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (9, 'Việt Hùng', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Lâm Hùng', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Khắc Long', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Minh Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Đạt Phong', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Tuấn Mạnh', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Hải Đức', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Tú Anh', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Bảo Nhi', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (10, 'Thanh Tuấn', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Hùng Vương', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Lực Cương', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Văn Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Huy Hiệp', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Minh Tiến', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Cường Thạo', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Tâm Chính', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Mạnh Quyết', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (11, 'Bảo Linh', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Long Nhân', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Bảo Khánh', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Minh Sơn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Tuấn Hùng', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Đức Thắng', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Tâm Phác', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Vinh Tường', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Huy Lâm', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (12, 'Anh Vũ', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Phúc Lâm', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Khánh Hoàng', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Sơn Việt', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Bảo Linh', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Mạnh Tân', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Hùng Anh', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Tường Vy', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Long Hải', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (13, 'Minh Khôi', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Thắng Hải', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Quốc Huy', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Anh Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Bảo Nhân', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Đức Hùng', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Tâm Kiên', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Mạnh Tâm', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Huy Phong', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (14, 'Vinh Hào', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Hoàng Long', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Minh Phong', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Anh Bảo', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Tuấn Khánh', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Hùng Đức', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Tâm Hải', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Sơn Minh', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Bảo Tú', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (15, 'Việt Hùng', 9, 'Tiền đạo');

INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Lâm Hùng', 1, 'Thủ môn');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Khắc Long', 2, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Minh Tuấn', 3, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Đạt Phong', 4, 'Hậu vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Tuấn Mạnh', 5, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Hải Đức', 6, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Tú Anh', 7, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Bảo Nhi', 8, 'Tiền vệ');
INSERT INTO players1 (team_id, name, shirt_number, role) VALUES (16, 'Thanh Tuấn', 9, 'Tiền đạo');

INSERT INTO team_history1 (team_id, year, prize, type) VALUES (1, '2025', 'Vô địch giải bóng đá vô địch Tỉnh Kon Tum', 'gold');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (1, '2024', 'Hạng Nhì Cup Các CLB Mạnh Tây Nguyên', 'silver');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (2, '2024', 'Vô địch Cup Các CLB Mạnh Tây Nguyên', 'gold');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (3, '2024', 'Hạng Ba giải bóng đá vô địch Tỉnh Kon Tum', 'bronze');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (4, '2023', 'Vô địch giải bóng đá phong trào Thành phố Kon Tum', 'gold');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (5, '2022', 'Giải phong cách toàn tỉnh', 'bronze');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (6, '2025', 'Hạng Nhì Giải bóng đá vô địch Phường', 'silver');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (7, '2024', 'Hạng Ba Giải bóng đá phong trào', 'bronze');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (8, '2023', 'Hạng Nhì Giải bóng đá vô địch Tỉnh', 'silver');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (9, '2025', 'Vô địch Giải Bóng Đá Sinh Viên UDCK', 'gold');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (9, '2024', 'Hạng Nhì Giải Bóng Đá Sinh Viên', 'silver');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (10, '2024', 'Hạng Ba Giải Bóng Đá Sinh Viên', 'bronze');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (11, '2023', 'Vô địch Giải Bóng Đá Sinh Viên Tây Nguyên', 'gold');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (12, '2022', 'Hạng Nhì Giải Bóng Đá Sinh Viên', 'silver');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (13, '2025', 'Hạng Ba Cúp các CLB vùng Cao Nguyên', 'bronze');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (14, '2024', 'Giải phong cách Giải Sinh Viên', 'gold');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (15, '2023', 'Hạng Nhì Giải Bóng Đá Sinh Viên', 'silver');
INSERT INTO team_history1 (team_id, year, prize, type) VALUES (16, '2025', 'Hạng Ba Giải Bóng Đá Sinh Viên', 'bronze');
