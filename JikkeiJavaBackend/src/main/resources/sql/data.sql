-- FoodCourt Initial Seed Data (MySQL 8.0)

-- Default Admin Account (password: admin123)
INSERT IGNORE INTO admin_accounts (id, email, password_hash, full_name, role) VALUES
('00000000-0000-0000-0000-000000000001', 'admin@foodcourt.com', '$2a$10$w8T0M9w3CgL7J/QpM.7w.e/kP63eQ/Zp2X1R8Z4j1k1k1k1k1k1k1', 'Admin Quản Trị FoodCourt', 'admin');

-- Food Stall Categories
INSERT IGNORE INTO food_stall_categories (id, name, slug, description, sort_order) VALUES
('cat-01', 'Ẩm Thực Việt Nam', 'am-thuc-viet-nam', 'Phở, bún, cơm tấm & đặc sản 3 miền', 1),
('cat-02', 'Ẩm Thực Châu Á', 'am-thuc-chau-a', 'Lẩu nướng Hàn Quốc, Sushi & Bento Nhật Bản', 2),
('cat-03', 'Ăn Nhanh & Đồ Uống', 'an-nhanh-do-uong', 'Bánh mì, trà sữa, cà phê & đồ ăn vặt', 3);

-- Food Stalls
INSERT IGNORE INTO food_stalls (id, category_id, name, slug, summary, description, cuisine_type, location_label, opening_hours, is_featured, sort_order, sample_image_url) VALUES
('stall-01', 'cat-01', 'Phở & Bún Việt', 'pho-bun-viet', 'Hương vị phở truyền thống Hà Nội và các món bún đặc sản.', 'Quầy ẩm thực chuyên phục vụ các món phở bò tái lăn, phở gà ta, bún chả Hà Nội nướng than hoa và bún bò Huế đậm đà.', 'Việt Nam', 'Tầng 1 - Quầy A01', '08:00 - 22:00', 1, 1, 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800'),
('stall-02', 'cat-01', 'Cơm Tấm Sài Gòn 1988', 'com-tam-sai-gon', 'Cơm tấm sườn bì chả nướng sốt ngũ vị truyền thống.', 'Sườn heo mọng nước nướng than, chả trứng béo ngậy, bì giòn cùng nước mắm chua ngọt chuẩn vị Sài Thành.', 'Việt Nam', 'Tầng 1 - Quầy A02', '09:00 - 22:00', 1, 2, 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800'),
('stall-03', 'cat-03', 'Bánh Mì & Cà Phê Phố', 'banh-mi-ca-phe-pho', 'Bánh mì giòn rụm kết hợp cà phê phin đậm chất Việt.', 'Phục vụ bánh mì nướng giòn thơm phức nhân thịt nguội, xíu mại, bơ béo ngậy cùng các dòng cà phê muối, cà phê trứng tinh tế.', 'Đồ ăn nhanh / Đồ uống', 'Tầng 1 - Quầy B01', '07:30 - 22:30', 1, 3, 'https://images.unsplash.com/photo-1626804475297-4160820cca25?w=800'),
('stall-04', 'cat-02', 'Seoul BBQ & Hotpot', 'seoul-bbq-hotpot', 'Thịt nướng Hàn Quốc mọng sốt & lẩu Tokbokki phô mai.', 'Trải nghiệm ẩm thực xứ Kim Chi với thịt bò Mỹ nướng sốt Galbi, lẩu quân đội và cơm trộn thố đá thơm phức.', 'Hàn Quốc', 'Tầng 2 - Quầy C01', '10:00 - 22:00', 1, 4, 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800'),
('stall-05', 'cat-03', 'Trà Sữa & Chè Cung Đình', 'tra-sua-che-cung-dinh', 'Trà sữa đậm vị trà Việt & các món chè tráng miệng.', 'Trà sữa nướng than, trà hoa quả tươi mát lạnh kết hợp chè bưởi An Giang, chè khúc bạch thanh mát.', 'Tráng miệng / Đồ uống', 'Tầng 1 - Quầy B02', '08:30 - 22:30', 0, 5, 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=800'),
('stall-06', 'cat-02', 'Tokyo Sushi & Donburi', 'tokyo-sushi-donburi', 'Sushi tươi ngon & cơm Donburi chuẩn phong cách Nhật.', 'Sashimi cá hồi tươi sống, Sushi cuộn bơ chiên xù và cơm Donburi bò Wagyu nướng sốt Teriyaki đặc biệt.', 'Nhật Bản', 'Tầng 2 - Quầy C02', '10:30 - 22:00', 0, 6, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800');

-- Dishes (Món ăn lẻ)
INSERT IGNORE INTO dishes (id, food_stall_id, name, slug, description, price_amount, currency, category_name, sample_image_url, is_available, is_featured, sort_order) VALUES
('dish-01', 'stall-01', 'Phở Bò Tái Lăn', 'pho-bo-tai-lan', 'Thịt bò xào nhanh trên lửa lớn với gừng hành tỏi, nước dùng béo thơm.', 65000.00, 'VND', 'Món Nước', 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800', 1, 1, 1),
('dish-02', 'stall-01', 'Phở Gà Ta Chặt Thang', 'pho-ga-ta-chat-thang', 'Thịt gà ta thả vườn dai ngọt, bánh phở mềm dẻo.', 55000.00, 'VND', 'Món Nước', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800', 1, 0, 2),
('dish-03', 'stall-01', 'Bún Chả Hà Nội Than Hoa', 'bun-cha-ha-noi', 'Chả miếng và chả viên nướng than hoa thơm nức, ăn kèm bún tươi & rau sống.', 60000.00, 'VND', 'Món Bún', 'https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=800', 1, 1, 3),

('dish-04', 'stall-02', 'Cơm Tấm Sườn Bì Chả Trứng', 'com-tam-suon-bi-cha', 'Sườn heo nướng tảng sốt mắm mật ong, bì giòn, chả hấp và trứng ốp la.', 65000.00, 'VND', 'Cơm Tấm', 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800', 1, 1, 1),
('dish-05', 'stall-02', 'Cơm Tấm Đùi Gà Chiên Mắm', 'com-tam-dui-ga-chien-mam', 'Đùi gà góc tư chiên mắm ớt giòn rụm ăn kèm đồ chua.', 60000.00, 'VND', 'Cơm Tấm', 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800', 1, 0, 2),

('dish-06', 'stall-03', 'Bánh Mì Đặt Biệt Phố Cổ', 'banh-mi-dac-biet', 'Nhân pa-tê bơ thơm ngậy, chả lụa, xá xíu, thịt nguội & rau dưa giòn ngon.', 35000.00, 'VND', 'Bánh Mì', 'https://images.unsplash.com/photo-1626804475297-4160820cca25?w=800', 1, 1, 1),
('dish-07', 'stall-03', 'Bánh Mì Xíu Mại Sốt Cà', 'banh-mi-xiu-mai', 'Xíu mại viên mềm thơm sốt cà chua đậm đà kèm hành ngò.', 30000.00, 'VND', 'Bánh Mì', 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800', 1, 0, 2),
('dish-08', 'stall-03', 'Cà Phê Muối Sài Gòn', 'ca-phe-muoi', 'Cà phê phin đậm đà lớp kem muối béo mặn đài vị.', 35000.00, 'VND', 'Đồ Uống', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800', 1, 1, 3),

('dish-09', 'stall-04', 'Cơm Trộn Thố Đá Bò Wagyu', 'com-tron-tho-da', 'Cơm trộn thịt bò Wagyu, trứng gà tươi, nấm & sốt Gochujang.', 89000.00, 'VND', 'Mon Hàn', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800', 1, 1, 1),
('dish-10', 'stall-04', 'Lẩu Tokbokki Phô Mai', 'lau-tokbokki-pho-mai', 'Bánh gạo dẻo, chả cá Hàn Quốc, xúc xích và viền phô mai kéo sợi.', 149000.00, 'VND', 'Mon Hàn', 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800', 1, 0, 2),

('dish-11', 'stall-05', 'Trà Sữa Ô Long Nướng Than', 'tra-sua-o-long-nuong', 'Trà ô long đậm vị nướng hòa quyện sữa tươi & trân châu đường đen.', 42000.00, 'VND', 'Trà Sữa', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=800', 1, 1, 1),
('dish-12', 'stall-05', 'Trà Hoa Quả Nhiệt Đới', 'tra-hoa-qua-nhiet-doi', 'Trà nhài mát lạnh kết hợp xoài, chanh leo, dưa hấu tươi mát.', 39000.00, 'VND', 'Trà Hoa Quả', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800', 1, 0, 2),

('dish-13', 'stall-06', 'Sashimi Cá Hồi Tươi (5 miếng)', 'sashimi-ca-hoi', 'Cá hồi Na-uy tươi sống xẻ trong ngày kèm mù tạt Wasabi tươi.', 12000.00, 'VND', 'Sushi & Sashimi', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800', 1, 1, 1),
('dish-14', 'stall-06', 'Cơm Donburi Bò Teriyaki', 'com-donburi-bo-teriyaki', 'Cơm dẻo Nhật phủ bò Mỹ nướng sốt ngọt đậm đà.', 85000.00, 'VND', 'Cơm Donburi', 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800', 1, 0, 2);

-- Menu Sets / Combos
INSERT IGNORE INTO menu_sets (id, name, description, price_amount, currency, conditions, sample_image_url, sort_order) VALUES
('set-01', 'Combo Trưa Văn Phòng Việt Nam', '1 Phở Bò Tái Lăn + 1 Bánh Mì Đặt Biệt + 1 Cà Phê Muối mát lạnh.', 125000.00, 'VND', 'Áp dụng cho đơn hàng khung giờ 11h - 14h hàng ngày.', 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800', 1),
('set-02', 'Set Đôi Hò Hẹn Hàn - Nhật', '1 Cơm Trộn Thố Đá Bò Wagyu + 1 Cơm Donburi Bò Teriyaki + 2 Trà Sữa Ô Long.', 239000.00, 'VND', 'Dành cho 2 người ăn, kèm panchan Hàn Quốc miễn phí.', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800', 2),
('set-03', 'Combo Tiệc Tráng Miệng & Trà Sữa', '2 Trà Sữa Ô Long Nướng + 2 Bánh Mì Xíu Mại Sốt Cà nóng hổi.', 135000.00, 'VND', 'Phù hợp nhóm bạn nghỉ trưa hoặc ăn vặt chiều.', 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=800', 3);

-- Food Events
INSERT IGNORE INTO food_events (id, title, slug, summary, body, event_start_at, event_end_at, promotion_label, sample_image_url, status) VALUES
('event-01', 'Lễ Hội Ẩm Thực Đường Phố 2026', 'le-hoi-am-thuc-duong-pho-2026', 'Thưởng thức hơn 100 món ăn đường phố đặc sắc từ khắp các vùng miền.', 'Hàng tuần vào Thứ 7 và Chủ Nhật, FoodCourt tổ chức không gian âm nhạc sống kết hợp trải nghiệm các quầy ẩm thực biểu diễn nướng trực tiếp.', '2026-08-01 09:00:00', '2026-08-31 22:00:00', 'Giảm 20% Toàn Bộ Menu', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800', 'published'),
('event-02', 'Tuần Lễ Hàn Quốc - Mua 1 Tặng 1 Tokbokki', 'tuan-le-han-quoc-tokbokki', 'Đặc quyền trải nghiệm ẩm thực Hàn Quốc siêu ưu đãi tại gian hàng Seoul BBQ.', 'Tặng 1 phần Tokbokki lắc phô mai khi gọi Lẩu Tokbokki hoặc Cơm trộn thố đá bất kỳ.', '2026-08-05 10:00:00', '2026-08-15 22:00:00', 'Mua 1 Tặng 1', 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800', 'published');

-- Orders & Order Items (Demo Multi-stall Orders)
INSERT IGNORE INTO orders (id, order_code, customer_name, customer_phone, note, order_type, payment_method, payment_status, order_status, total_amount, created_at) VALUES
('ord-01', 'FC2607-1001', 'Nguyễn Văn An', '0912345678', 'Ăn tại chỗ quầy B01, xin nhiều ớt tươi', 'DINE_IN', 'COD', 'UNPAID', 'PENDING', 160000.00, '2026-07-28 01:00:00'),
('ord-02', 'FC2607-1002', 'Trần Thị Bình', '0987654321', 'Giao mang về cổng chính FoodCourt', 'TAKEAWAY', 'DEMO_PAID', 'PAID', 'CONFIRMED', 125000.00, '2026-07-28 01:15:00'),
('ord-03', 'FC2607-1003', 'Lê Hoàng Nam', '0903112233', 'Không hành tây ở phở bò', 'DINE_IN', 'COD', 'PAID', 'PREPARING', 189000.00, '2026-07-28 01:25:00'),
('ord-04', 'FC2607-1004', 'Phạm Minh Khoa', '0934556677', 'Ăn tại khu bàn sân thượng', 'DINE_IN', 'DEMO_PAID', 'PAID', 'READY', 204000.00, '2026-07-28 01:30:00'),
('ord-05', 'FC2607-1005', 'Đỗ Mai Phương', '0977889900', 'Đã giao thành công cho khách', 'TAKEAWAY', 'COD', 'PAID', 'COMPLETED', 130000.00, '2026-07-28 01:40:00');

INSERT IGNORE INTO order_items (id, order_id, food_stall_id, food_stall_name, item_type, item_id, item_name, unit_price, quantity, subtotal, item_note) VALUES
('item-01', 'ord-01', 'stall-01', 'Phở & Bún Việt', 'DISH', 'dish-01', 'Phở Bò Tái Lăn', 65000.00, 1, 65000.00, 'Nhiều hành lá'),
('item-02', 'ord-01', 'stall-01', 'Phở & Bún Việt', 'DISH', 'dish-03', 'Bún Chả Hà Nội Than Hoa', 60000.00, 1, 60000.00, NULL),
('item-03', 'ord-01', 'stall-03', 'Bánh Mì & Cà Phê Phố', 'DISH', 'dish-08', 'Cà Phê Muối Sài Gòn', 35000.00, 1, 35000.00, 'Ít đường'),

('item-04', 'ord-02', 'stall-01', 'Phở & Bún Việt', 'MENU_SET', 'set-01', 'Combo Trưa Văn Phòng Việt Nam', 125000.00, 1, 125000.00, 'Đóng hộp mang về'),

('item-05', 'ord-03', 'stall-02', 'Cơm Tấm Sài Gòn 1988', 'DISH', 'dish-04', 'Cơm Tấm Sườn Bì Chả Trứng', 65000.00, 1, 65000.00, 'Sườn chín kỹ'),
('item-06', 'ord-03', 'stall-06', 'Tokyo Sushi & Donburi', 'DISH', 'dish-13', 'Sashimi Cá Hồi Tươi (5 miếng)', 120000.00, 1, 120000.00, 'Nhiều Wasabi'),

('item-07', 'ord-04', 'stall-04', 'Seoul BBQ & Hotpot', 'DISH', 'dish-09', 'Cơm Trộn Thố Đá Bò Wagyu', 89000.00, 1, 89000.00, NULL),
('item-08', 'ord-04', 'stall-05', 'Trà Sữa & Chè Cung Đình', 'DISH', 'dish-11', 'Trà Sữa Ô Long Nướng Than', 42000.00, 2, 84000.00, '70% đường, 50% đá');

-- Catering Requests (B2B)
INSERT IGNORE INTO catering_requests (id, organization_name, contact_name, email, phone, request_type, expected_date, guest_count, fnb_required, message, status) VALUES
('cat-req-01', 'Công ty FPT Software', 'Nguyễn Thị Hoa', 'hoa.nguyen@fpt.com', '0911223344', 'CATERING', '2026-08-20', 50, 1, 'Đặt tiệc buffet ẩm thực 3 miền cho sự kiện kỉ niệm thành lập công ty.', 'new'),
('cat-req-02', 'Ngân hàng Vietcombank', 'Lê Tuấn Anh', 'anhlt@vietcombank.com.vn', '0988776655', 'CATERING', '2026-09-02', 100, 1, 'Báo giá tiệc trà chiều & combo đồ ăn nhẹ cho hội nghị khách hàng.', 'new');

-- Contact Leads
INSERT IGNORE INTO contact_leads (id, full_name, email, phone, request_type, message, status) VALUES
('contact-01', 'Phạm Quốc Bảo', 'baopq@gmail.com', '0933445566', 'GENERAL', 'Tôi muốn tư vấn đăng ký thuê quầy gian hàng ẩm thực tại FoodCourt.', 'new');

-- Job Posts
INSERT IGNORE INTO job_posts (id, title, slug, department, location, employment_type, description, requirements, benefits, status) VALUES
('job-01', 'Quản Lý Quầy Ẩm Thực (Floor Supervisor)', 'quan-ly-quay-am-thuc', 'Vận Hành', 'Tầng 1 FoodCourt', 'FULL_TIME', 'Giám sát hoạt động quầy ăn, hỗ trợ khách hàng và điều phối đơn hàng.', 'Kinh nghiệm 1 năm quản lý nhà hàng/food court.', 'Lương 10-15tr + Phụ cấp ăn trưa + BHXH.', 'published'),
('job-02', 'Thu Ngân & Nhân Viên Phục Vụ', 'thu-ngan-nhan-vien-phuc-vu', 'Dịch Vụ', 'Tầng 1 & 2 FoodCourt', 'PART_TIME', 'Chào đón khách hàng, hướng dẫn đặt món trên hệ thống và thu ngân.', 'Nhanh nhẹn, giao tiếp tốt.', 'Lương 25k - 35k/giờ + Tiền thưởng.', 'published');

-- Banners
INSERT IGNORE INTO banners (id, title, subtitle, cta_label, cta_url, placement, sort_order, status, sample_image_url) VALUES
('banner-01', 'Chào Mừng Đến Với FoodCourt', 'Hội tụ hơn 30 gian hàng ẩm thực đặc sắc từ Việt Nam, Hàn Quốc, Nhật Bản và phương Tây.', 'Khám Phá Gian Hàng', '/food-stalls', 'home_hero', 1, 'published', 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=1200');

-- FAQ Items
INSERT IGNORE INTO faq_items (id, question, answer, category, sort_order, status) VALUES
('faq-01', 'FoodCourt có mở cửa vào các ngày lễ không?', 'FoodCourt mở cửa tất cả các ngày trong tuần từ 08:00 đến 22:30, kể cả các ngày Lễ Tết.', 'Giờ Mở Cửa', 1, 'published'),
('faq-02', 'Tôi có thể đặt món trực tuyến và đến lấy tại chỗ không?', 'Có, bạn có thể đặt món trên website, chọn hình thức "Mang về" hoặc "Tại chỗ" và theo dõi mã đơn hàng.', 'Đặt Món', 2, 'published'),
('faq-03', 'Hình thức thanh toán tại FoodCourt như thế nào?', 'Bạn có thể lựa chọn thanh toán khi nhận hàng (COD) hoặc thanh toán giả lập demo trực tiếp qua website.', 'Thanh Toán', 3, 'published');
