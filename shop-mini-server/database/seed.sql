-- ShopMini – dữ liệu mẫu (4 danh mục và 16 sản phẩm)
INSERT INTO public.categories (name)
VALUES
  ('Thời trang'),
  ('Điện tử'),
  ('Gia dụng'),
  ('Phụ kiện')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.products (name, price, image_url, description, stock, category_id)
SELECT v.name, v.price, v.image_url, v.description, v.stock, c.id
FROM (VALUES
  ('Áo thun basic', 150000, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=450&fit=crop&q=80', 'Áo thun cotton 100% form regular, thấm hút mồ hôi tốt, mềm mại và bền màu sau nhiều lần giặt.', 12, 'Thời trang'),
  ('Quần jean slim', 420000, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=450&fit=crop&q=80', 'Quần jean co giãn nhẹ, ống đứng ôm vừa, phù hợp mặc hàng ngày và đi chơi.', 5, 'Thời trang'),
  ('Tai nghe Bluetooth', 690000, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=450&fit=crop&q=80', 'Tai nghe không dây, pin 20 giờ, kết nối Bluetooth 5.3, âm thanh rõ nét với bass sâu.', 0, 'Điện tử'),
  ('Bình giữ nhiệt 500ml', 185000, 'https://images.unsplash.com/photo-1602143407151-7111542cc6b9?w=600&h=450&fit=crop&q=80', 'Bình inox 2 lớp, giữ nóng 12 giờ, giữ lạnh 24 giờ, nắp kín chống đổ.', 20, 'Gia dụng'),
  ('Balo laptop 15 inch', 550000, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=450&fit=crop&q=80', 'Balo chống sốc cho laptop đến 15.6 inch, nhiều ngăn tiện lợi, chất liệu chống nước nhẹ.', 8, 'Phụ kiện'),
  ('Chuột không dây', 245000, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=450&fit=crop&q=80', 'Chuột không dây 2.4 GHz, pin AA dùng khoảng 12 tháng, cảm biến chính xác cao.', 15, 'Điện tử'),
  ('Áo khoác gió xanh biển', 480000, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=450&fit=crop&q=80', 'Áo khoác gió nhẹ, chống nước cơ bản, form rộng thoải mái, màu xanh biển hiện đại.', 4, 'Thời trang'),
  ('Giày sneaker trắng', 650000, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=450&fit=crop&q=80', 'Giày sneaker trắng tối giản, đế êm, dễ phối đồ, phù hợp đi học và đi làm.', 9, 'Thời trang'),
  ('Bàn phím cơ không dây', 620000, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=450&fit=crop&q=80', 'Bàn phím cơ không dây, switch tactile, pin lâu, thiết kế compact cho làm việc và chơi game.', 3, 'Điện tử'),
  ('Loa Bluetooth mini', 390000, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=450&fit=crop&q=80', 'Loa Bluetooth mini công suất lớn, bass mạnh, chống nước IPX5, pin 10 giờ.', 11, 'Điện tử'),
  ('Đèn bàn học LED', 275000, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=450&fit=crop&q=80', 'Đèn bàn LED chống cận, 3 mức sáng, cổ ngỗng linh hoạt, tiết kiệm điện.', 14, 'Gia dụng'),
  ('Máy khuếch tán tinh dầu', 320000, 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&h=450&fit=crop&q=80', 'Máy khuếch tán tinh dầu siêu âm, đèn LED đổi màu, hẹn giờ tự động, làm sạch không khí.', 2, 'Gia dụng'),
  ('Ly sứ giữ nhiệt văn phòng', 145000, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=450&fit=crop&q=80', 'Ly sứ cao cấp giữ nhiệt tốt, nắp silicone kín, thiết kế tối giản cho bàn làm việc.', 0, 'Gia dụng'),
  ('Kính mát thời trang', 290000, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=450&fit=crop&q=80', 'Kính mát UV400, gọng nhẹ, kiểu dáng hiện đại, phù hợp cả nam và nữ.', 7, 'Phụ kiện'),
  ('Đồng hồ dây da tối giản', 670000, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=450&fit=crop&q=80', 'Đồng hồ dây da thật, mặt tối giản, chống nước 3ATM, phong cách thanh lịch.', 4, 'Phụ kiện'),
  ('Túi đeo chéo canvas', 230000, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=450&fit=crop&q=80', 'Túi đeo chéo canvas bền chắc, nhiều ngăn, phù hợp đi phố và du lịch ngắn ngày.', 16, 'Phụ kiện')
) AS v(name, price, image_url, description, stock, category_name)
JOIN public.categories c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM public.products p WHERE p.name = v.name
);
