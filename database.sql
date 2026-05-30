-- Database setup script for hệ thống quản lý giải đấu
-- Chạy câu lệnh này trong MySQL để setup database

-- Tạo database
CREATE DATABASE IF NOT EXISTS hethongbongda;
USE hethongbongda;

-- Tạo table users
DROP TABLE IF EXISTS users;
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

-- Tạo table teams
CREATE TABLE IF NOT EXISTS teams (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  logo_type VARCHAR(50) DEFAULT 'academy',
  matches INT DEFAULT 0,
  points INT DEFAULT 0,
  goals INT DEFAULT 0,
  conceded INT DEFAULT 0,
  form VARCHAR(20) DEFAULT '0-0-0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo table matches
CREATE TABLE IF NOT EXISTS matches (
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
-- SAMPLE DATA FOR TESTING
-- ======================

-- Insert sample teams
INSERT INTO teams (name, logo_type, matches, points, goals, conceded, form)
VALUES 
('FC Barcelona', 'academy', 5, 13, 12, 3, 'W-W-D-W-W'),
('Real Madrid', 'academy', 5, 12, 14, 5, 'W-W-W-D-L'),
('Atletico Madrid', 'academy', 5, 10, 8, 4, 'W-D-W-L-W'),
('Sevilla', 'academy', 5, 8, 7, 9, 'D-W-L-D-L'),
('Valencia', 'academy', 5, 7, 6, 8, 'W-L-D-L-L'),
('Athletic Bilbao', 'academy', 5, 6, 5, 7, 'D-L-W-L-D'),
('Real Sociedad', 'academy', 5, 5, 4, 6, 'L-L-W-L-D');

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
