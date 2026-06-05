-- =====================================================================
-- INSERT DATA CHO CÁC BẢNG: teams, players, team_history
-- =====================================================================

-- =====================================================================
-- 1. INSERT dữ liệu cho BẢNG TEAMS (20 đội bóng)
-- =====================================================================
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
-- 2. Insert dữ liệu cho BẢNG PLAYERS
-- =====================================================================

-- CẦU THỦ ĐỘI 1: Trường Chinh FC (ID = 1)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(1, 'Hoàng Anh (C)', 10, 'Tiền đạo', 'Đội trưởng, cầu thủ chuyên nghiệp, kinh nghiệm 8 năm'),
(1, 'Tiến Đạt', 7, 'Tiền vệ', 'Tiền vệ cánh trái, tốc độ nhanh, kỹ thuật tốt'),
(1, 'Văn Đức', 5, 'Hậu vệ', 'Hậu vệ phòng ngự, phòng chống tốt'),
(1, 'Nguyễn Văn Anh', 1, 'Thủ môn', 'Thủ môn kinh nghiệm, phản ứng nhanh'),
(1, 'Trần Minh Bảo', 3, 'Hậu vệ', 'Hậu vệ trái, tấn công hỗ trợ'),
(1, 'Lê Hoàng Cường', 6, 'Tiền vệ', 'Tiền vệ công thủ toàn năng'),
(1, 'Phạm Thành Long', 11, 'Tiền đạo', 'Tiền đạo cánh phải, dứt điểm chính xác'),
(1, 'Vũ Hoàng Nam', 8, 'Tiền vệ', 'Tiền vệ trung tâm, chuyển bóng tốt'),
(1, 'Đặng Phan Đăng', 2, 'Hậu vệ', 'Hậu vệ phải, cắt bóng kịp thời');

-- CẦU THỦ ĐỘI 2: Duy Tân FC (ID = 2)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(2, 'Quốc Bảo', 10, 'Tiền đạo', 'Tiền đạo chính, ghi bàn nhiều'),
(2, 'Minh Tú', 7, 'Tiền vệ', 'Tiền vệ cánh, tấn công tốt'),
(2, 'Tuấn Hải', 5, 'Hậu vệ', 'Hậu vệ trung tâm'),
(2, 'Phạm Hải Dương', 1, 'Thủ môn', 'Thủ môn tài ba'),
(2, 'Hoàng Anh Duy', 3, 'Hậu vệ', 'Hậu vệ trái'),
(2, 'Võ Tiến Danh', 6, 'Tiền vệ', 'Tiền vệ phòng ngự'),
(2, 'Nguyễn Đình Trọng', 11, 'Tiền đạo', 'Tiền đạo cánh phải'),
(2, 'Bùi Duy Mạnh', 8, 'Tiền vệ', 'Tiền vệ trung tâm'),
(2, 'Lê Văn Xuân', 2, 'Hậu vệ', 'Hậu vệ phải');

-- CẦU THỦ ĐỘI 3: Ngô Mây FC (ID = 3)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`, `bio`) VALUES
(3, 'Đức Thắng', 10, 'Tiền đạo', 'Tiền đạo'),
(3, 'Văn Thanh', 7, 'Tiền vệ', 'Tiền vệ cánh'),
(3, 'Bùi Xuân Hiếu', 5, 'Hậu vệ', 'Hậu vệ'),
(3, 'Đỗ Hoài Nam', 1, 'Thủ môn', 'Thủ môn'),
(3, 'Lý Gia Kiệt', 3, 'Hậu vệ', 'Hậu vệ trái'),
(3, 'Trần Đình Khương', 6, 'Tiền vệ', 'Tiền vệ'),
(3, 'Nguyễn Văn Toàn', 11, 'Tiền đạo', 'Tiền đạo cánh'),
(3, 'Phạm Đức Huy', 2, 'Hậu vệ', 'Hậu vệ phải');

-- CẦU THỦ ĐỘI 4: Quang Trung FC (ID = 4)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(4, 'Thành Lương', 10, 'Tiền đạo'),
(4, 'Xuân Trường', 6, 'Tiền vệ'),
(4, 'Nguyễn Triệu Vỹ', 5, 'Hậu vệ'),
(4, 'Phan Văn Phong', 1, 'Thủ môn'),
(4, 'Vũ Hoàng Gia', 3, 'Hậu vệ');

-- CẦU THỦ ĐỘI 5: Lê Lợi FC (ID = 5)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(5, 'Văn Quyết', 10, 'Tiền đạo'),
(5, 'Duy Mạnh', 5, 'Hậu vệ'),
(5, 'Trần Thanh Tâm', 6, 'Tiền vệ'),
(5, 'Lê Hữu Đức', 1, 'Thủ môn'),
(5, 'Đặng Văn Lộc', 3, 'Hậu vệ');

-- CẦU THỦ ĐỘI 6: Nguyễn Trãi FC (ID = 6)
INSERT INTO `players` (`team_id`, `name`, `shirt_number`, `role`) VALUES
(6, 'Hùng Dũng', 10, 'Tiền đạo'),
(6, 'Ngọc Hải', 5, 'Hậu vệ'),
(6, 'Võ Hoàng Yến', 7, 'Tiền vệ'),
(6, 'Phạm Minh Thái', 6, 'Tiền vệ'),
(6, 'Nguyễn Hoàng Đức', 1, 'Thủ môn');

-- =====================================================================
-- 3. Insert dữ liệu cho BẢNG TEAM_HISTORY
-- =====================================================================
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
(10, '2023', 'Vô địch giải Tây Nguyên', 'gold'),
(1, '2022', 'Hạng Nhất giải phong trào toàn tỉnh', 'silver'),
(2, '2022', 'Hạng Ba Cup Đội bóng các phường', 'bronze'),
(6, '2024', 'Hạng Hai giải bóng đá phong trào', 'silver'),
(7, '2024', 'Hạng Ba giải bóng đá vô địch Tỉnh', 'bronze');
