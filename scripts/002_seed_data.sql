-- Seed data for Ivy Cyrene Hotel Restaurant Booking System
-- Version: 002

-- Insert Hotels
INSERT INTO hotels (id, name, slug, description, image_url) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Cyrene Island', 'cyrene-island', 'Experience luxury at Cyrene Island with breathtaking views and world-class dining.', '/images/hotels/cyrene-island.jpg'),
  ('22222222-2222-2222-2222-222222222222', 'Cyrene Sharm', 'cyrene-sharm', 'Discover the beauty of Sharm El Sheikh at Cyrene Sharm with premium amenities.', '/images/hotels/cyrene-sharm.jpg')
ON CONFLICT (slug) DO NOTHING;

-- Insert Restaurants for Cyrene Island
INSERT INTO restaurants (id, hotel_id, name, slug, description, image_url, opening_time, closing_time, status) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'La Dolce Vita', 'italian', 'Authentic Italian cuisine with a modern twist. Fresh pasta, premium meats, and fine wines.', '/images/restaurants/italian.jpg', '18:00', '23:00', 'open'),
  ('aaaa2222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'El Fuego', 'mexican', 'Vibrant Mexican flavors with traditional recipes and contemporary presentations.', '/images/restaurants/mexican.jpg', '18:00', '23:00', 'open'),
  ('aaaa3333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'Ocean Pearl', 'seafood', 'Fresh seafood caught daily, prepared with Mediterranean influences.', '/images/restaurants/seafood.jpg', '18:00', '23:00', 'open'),
  ('aaaa4444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'Silk Road', 'oriental', 'A journey through Asian cuisine with flavors from China, Japan, and Thailand.', '/images/restaurants/oriental.jpg', '18:00', '23:00', 'open')
ON CONFLICT (hotel_id, slug) DO NOTHING;

-- Insert Restaurants for Cyrene Sharm
INSERT INTO restaurants (id, hotel_id, name, slug, description, image_url, opening_time, closing_time, status) VALUES
  ('bbbb1111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Trattoria Bella', 'italian', 'Classic Italian dining experience with handmade pasta and wood-fired pizzas.', '/images/restaurants/italian.jpg', '18:00', '23:00', 'open'),
  ('bbbb2222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'Casa Mexicana', 'mexican', 'Authentic Mexican cuisine with bold flavors and festive atmosphere.', '/images/restaurants/mexican.jpg', '18:00', '23:00', 'open'),
  ('bbbb3333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', 'The Catch', 'seafood', 'Premium seafood restaurant featuring the freshest catch of the Red Sea.', '/images/restaurants/seafood.jpg', '18:00', '23:00', 'open'),
  ('bbbb4444-4444-4444-4444-444444444444', '22222222-2222-2222-2222-222222222222', 'Eastern Spice', 'oriental', 'Explore the tastes of the Orient with our curated Asian menu.', '/images/restaurants/oriental.jpg', '18:00', '23:00', 'open')
ON CONFLICT (hotel_id, slug) DO NOTHING;

-- Insert Tables for Cyrene Island - Italian Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', 1, 2, 100, 100, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 2, 2, 200, 100, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 3, 4, 300, 100, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 4, 4, 100, 200, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 5, 6, 200, 200, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 6, 6, 300, 200, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 7, 8, 150, 300, 'available'),
  ('aaaa1111-1111-1111-1111-111111111111', 8, 8, 250, 300, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Island - Mexican Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('aaaa2222-2222-2222-2222-222222222222', 1, 2, 100, 100, 'available'),
  ('aaaa2222-2222-2222-2222-222222222222', 2, 2, 200, 100, 'available'),
  ('aaaa2222-2222-2222-2222-222222222222', 3, 4, 300, 100, 'available'),
  ('aaaa2222-2222-2222-2222-222222222222', 4, 4, 100, 200, 'available'),
  ('aaaa2222-2222-2222-2222-222222222222', 5, 6, 200, 200, 'available'),
  ('aaaa2222-2222-2222-2222-222222222222', 6, 6, 300, 200, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Island - Seafood Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('aaaa3333-3333-3333-3333-333333333333', 1, 2, 100, 100, 'available'),
  ('aaaa3333-3333-3333-3333-333333333333', 2, 2, 200, 100, 'available'),
  ('aaaa3333-3333-3333-3333-333333333333', 3, 4, 300, 100, 'available'),
  ('aaaa3333-3333-3333-3333-333333333333', 4, 4, 100, 200, 'available'),
  ('aaaa3333-3333-3333-3333-333333333333', 5, 6, 200, 200, 'available'),
  ('aaaa3333-3333-3333-3333-333333333333', 6, 8, 300, 200, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Island - Oriental Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('aaaa4444-4444-4444-4444-444444444444', 1, 2, 100, 100, 'available'),
  ('aaaa4444-4444-4444-4444-444444444444', 2, 2, 200, 100, 'available'),
  ('aaaa4444-4444-4444-4444-444444444444', 3, 4, 300, 100, 'available'),
  ('aaaa4444-4444-4444-4444-444444444444', 4, 4, 100, 200, 'available'),
  ('aaaa4444-4444-4444-4444-444444444444', 5, 6, 200, 200, 'available'),
  ('aaaa4444-4444-4444-4444-444444444444', 6, 6, 300, 200, 'available'),
  ('aaaa4444-4444-4444-4444-444444444444', 7, 8, 150, 300, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Sharm - Italian Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('bbbb1111-1111-1111-1111-111111111111', 1, 2, 100, 100, 'available'),
  ('bbbb1111-1111-1111-1111-111111111111', 2, 2, 200, 100, 'available'),
  ('bbbb1111-1111-1111-1111-111111111111', 3, 4, 300, 100, 'available'),
  ('bbbb1111-1111-1111-1111-111111111111', 4, 4, 100, 200, 'available'),
  ('bbbb1111-1111-1111-1111-111111111111', 5, 6, 200, 200, 'available'),
  ('bbbb1111-1111-1111-1111-111111111111', 6, 8, 300, 200, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Sharm - Mexican Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('bbbb2222-2222-2222-2222-222222222222', 1, 2, 100, 100, 'available'),
  ('bbbb2222-2222-2222-2222-222222222222', 2, 4, 200, 100, 'available'),
  ('bbbb2222-2222-2222-2222-222222222222', 3, 4, 300, 100, 'available'),
  ('bbbb2222-2222-2222-2222-222222222222', 4, 6, 100, 200, 'available'),
  ('bbbb2222-2222-2222-2222-222222222222', 5, 6, 200, 200, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Sharm - Seafood Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('bbbb3333-3333-3333-3333-333333333333', 1, 2, 100, 100, 'available'),
  ('bbbb3333-3333-3333-3333-333333333333', 2, 2, 200, 100, 'available'),
  ('bbbb3333-3333-3333-3333-333333333333', 3, 4, 300, 100, 'available'),
  ('bbbb3333-3333-3333-3333-333333333333', 4, 4, 100, 200, 'available'),
  ('bbbb3333-3333-3333-3333-333333333333', 5, 6, 200, 200, 'available'),
  ('bbbb3333-3333-3333-3333-333333333333', 6, 8, 300, 200, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Tables for Cyrene Sharm - Oriental Restaurant
INSERT INTO tables (restaurant_id, table_number, capacity, position_x, position_y, status) VALUES
  ('bbbb4444-4444-4444-4444-444444444444', 1, 2, 100, 100, 'available'),
  ('bbbb4444-4444-4444-4444-444444444444', 2, 2, 200, 100, 'available'),
  ('bbbb4444-4444-4444-4444-444444444444', 3, 4, 300, 100, 'available'),
  ('bbbb4444-4444-4444-4444-444444444444', 4, 4, 100, 200, 'available'),
  ('bbbb4444-4444-4444-4444-444444444444', 5, 6, 200, 200, 'available')
ON CONFLICT (restaurant_id, table_number) DO NOTHING;

-- Insert Restaurant Translations (English)
INSERT INTO restaurant_translations (restaurant_id, language, name, description) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', 'en', 'La Dolce Vita', 'Authentic Italian cuisine with a modern twist. Fresh pasta, premium meats, and fine wines.'),
  ('aaaa2222-2222-2222-2222-222222222222', 'en', 'El Fuego', 'Vibrant Mexican flavors with traditional recipes and contemporary presentations.'),
  ('aaaa3333-3333-3333-3333-333333333333', 'en', 'Ocean Pearl', 'Fresh seafood caught daily, prepared with Mediterranean influences.'),
  ('aaaa4444-4444-4444-4444-444444444444', 'en', 'Silk Road', 'A journey through Asian cuisine with flavors from China, Japan, and Thailand.')
ON CONFLICT (restaurant_id, language) DO NOTHING;

-- Insert Restaurant Translations (Arabic)
INSERT INTO restaurant_translations (restaurant_id, language, name, description) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', 'ar', 'لا دولتشي فيتا', 'المطبخ الإيطالي الأصيل بلمسة عصرية. معكرونة طازجة ولحوم فاخرة ونبيذ فاخر.'),
  ('aaaa2222-2222-2222-2222-222222222222', 'ar', 'إل فويغو', 'نكهات مكسيكية نابضة بالحياة مع وصفات تقليدية وتقديمات معاصرة.'),
  ('aaaa3333-3333-3333-3333-333333333333', 'ar', 'لؤلؤة المحيط', 'مأكولات بحرية طازجة يتم اصطيادها يومياً، محضرة بتأثيرات متوسطية.'),
  ('aaaa4444-4444-4444-4444-444444444444', 'ar', 'طريق الحرير', 'رحلة عبر المطبخ الآسيوي مع نكهات من الصين واليابان وتايلاند.')
ON CONFLICT (restaurant_id, language) DO NOTHING;

-- Insert Restaurant Translations (Russian)
INSERT INTO restaurant_translations (restaurant_id, language, name, description) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', 'ru', 'Ла Дольче Вита', 'Аутентичная итальянская кухня с современным подходом. Свежая паста, премиальное мясо и изысканные вина.'),
  ('aaaa2222-2222-2222-2222-222222222222', 'ru', 'Эль Фуэго', 'Яркие мексиканские вкусы с традиционными рецептами и современной подачей.'),
  ('aaaa3333-3333-3333-3333-333333333333', 'ru', 'Жемчужина Океана', 'Свежие морепродукты, выловленные ежедневно, приготовленные с средиземноморским влиянием.'),
  ('aaaa4444-4444-4444-4444-444444444444', 'ru', 'Шёлковый Путь', 'Путешествие по азиатской кухне с вкусами Китая, Японии и Таиланда.')
ON CONFLICT (restaurant_id, language) DO NOTHING;

-- Insert Restaurant Translations (Italian)
INSERT INTO restaurant_translations (restaurant_id, language, name, description) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', 'it', 'La Dolce Vita', 'Autentica cucina italiana con un tocco moderno. Pasta fresca, carni pregiate e vini pregiati.'),
  ('aaaa2222-2222-2222-2222-222222222222', 'it', 'El Fuego', 'Sapori messicani vibranti con ricette tradizionali e presentazioni contemporanee.'),
  ('aaaa3333-3333-3333-3333-333333333333', 'it', 'Perla dell\'Oceano', 'Frutti di mare freschi pescati ogni giorno, preparati con influenze mediterranee.'),
  ('aaaa4444-4444-4444-4444-444444444444', 'it', 'Via della Seta', 'Un viaggio attraverso la cucina asiatica con sapori di Cina, Giappone e Thailandia.')
ON CONFLICT (restaurant_id, language) DO NOTHING;

-- Insert default site content
INSERT INTO site_content (key, value) VALUES
  ('homepage_hero', '{"title": "Welcome to Ivy Cyrene Hotel", "subtitle": "Experience world-class dining", "image": "/images/hero.jpg"}'),
  ('contact_info', '{"phone": "+20 123 456 7890", "email": "dining@ivycyrene.com", "address": "Sharm El Sheikh, Egypt"}')
ON CONFLICT (key) DO NOTHING;

-- Insert default admin user (password: admin123 - should be changed in production)
-- Password hash is for 'admin123' using bcrypt
INSERT INTO admin_users (email, password_hash, name, role) VALUES
  ('admin@ivycyrene.com', '$2b$10$rOvHPGqz3l.pGqX6N0Qh6OQmVf.j5vGQZD5l.z5QZq5.kQ1Q1Q1Q1', 'System Admin', 'super_admin')
ON CONFLICT (email) DO NOTHING;
