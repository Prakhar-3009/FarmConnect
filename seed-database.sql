-- FarmConnect Database Seed Script
-- This script populates the database with sample data for testing and demonstration

-- Clear existing data (optional - uncomment if you want to start fresh)
-- DELETE FROM orders;
-- DELETE FROM products;
-- DELETE FROM farmer_requests;
-- DELETE FROM user_profiles;

-- Insert sample users with different roles
INSERT INTO user_profiles (id, email, full_name, role, created_at, updated_at) VALUES
-- Regular Users
('user_001', 'john.doe@example.com', 'John Doe', 'user', NOW() - INTERVAL '30 days', NOW() - INTERVAL '30 days'),
('user_002', 'sarah.smith@example.com', 'Sarah Smith', 'user', NOW() - INTERVAL '25 days', NOW() - INTERVAL '25 days'),
('user_003', 'mike.johnson@example.com', 'Mike Johnson', 'user', NOW() - INTERVAL '20 days', NOW() - INTERVAL '20 days'),
('user_004', 'emma.wilson@example.com', 'Emma Wilson', 'user', NOW() - INTERVAL '15 days', NOW() - INTERVAL '15 days'),
('user_005', 'david.brown@example.com', 'David Brown', 'user', NOW() - INTERVAL '10 days', NOW() - INTERVAL '10 days'),

-- Farmers
('farmer_001', 'tom.green@example.com', 'Tom Green', 'farmer', NOW() - INTERVAL '45 days', NOW() - INTERVAL '45 days'),
('farmer_002', 'lisa.organic@example.com', 'Lisa Organic', 'farmer', NOW() - INTERVAL '40 days', NOW() - INTERVAL '40 days'),
('farmer_003', 'mark.fresh@example.com', 'Mark Fresh', 'farmer', NOW() - INTERVAL '35 days', NOW() - INTERVAL '35 days'),
('farmer_004', 'anna.local@example.com', 'Anna Local', 'farmer', NOW() - INTERVAL '30 days', NOW() - INTERVAL '30 days'),
('farmer_005', 'james.farm@example.com', 'James Farm', 'farmer', NOW() - INTERVAL '25 days', NOW() - INTERVAL '25 days'),

-- Admin
('admin_001', 'admin@farmconnect.com', 'Admin User', 'admin', NOW() - INTERVAL '60 days', NOW() - INTERVAL '60 days');

-- Insert sample farmer requests (some approved, some pending)
INSERT INTO farmer_requests (id, user_id, full_name, phone_number, location, farming_type, reason, status, created_at, updated_at) VALUES
-- Approved requests (these users are already farmers)
(gen_random_uuid(), 'farmer_001', 'Tom Green', '+1-555-0101', 'Green Valley, CA', 'Vegetables', 'Passionate about organic farming and sustainable practices', 'approved', NOW() - INTERVAL '45 days', NOW() - INTERVAL '45 days'),
(gen_random_uuid(), 'farmer_002', 'Lisa Organic', '+1-555-0102', 'Organic Hills, OR', 'Fruits', 'Specializing in organic fruit production with 10 years experience', 'approved', NOW() - INTERVAL '40 days', NOW() - INTERVAL '40 days'),
(gen_random_uuid(), 'farmer_003', 'Mark Fresh', '+1-555-0103', 'Fresh Meadows, WA', 'Mixed', 'Family farm with diverse crop selection and livestock', 'approved', NOW() - INTERVAL '35 days', NOW() - INTERVAL '35 days'),
(gen_random_uuid(), 'farmer_004', 'Anna Local', '+1-555-0104', 'Local Farm, TX', 'Herbs', 'Specializing in medicinal herbs and spices', 'approved', NOW() - INTERVAL '30 days', NOW() - INTERVAL '30 days'),
(gen_random_uuid(), 'farmer_005', 'James Farm', '+1-555-0105', 'James Ranch, CO', 'Grains', 'Large-scale grain and wheat production', 'approved', NOW() - INTERVAL '25 days', NOW() - INTERVAL '25 days'),

-- Pending requests
(gen_random_uuid(), 'user_001', 'John Doe', '+1-555-0201', 'New Farm, NY', 'Vegetables', 'Starting a small vegetable garden and want to sell locally', 'pending', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
(gen_random_uuid(), 'user_002', 'Sarah Smith', '+1-555-0202', 'Smith Garden, FL', 'Fruits', 'Growing tropical fruits and want to expand to online sales', 'pending', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days');

-- Insert sample products
INSERT INTO products (id, farmer_id, name, description, price, category, stock_quantity, image_url, is_active, created_at, updated_at) VALUES
-- Tom Green's Products (Vegetables)
(gen_random_uuid(), 'farmer_001', 'Organic Tomatoes', 'Fresh, vine-ripened organic tomatoes grown without pesticides. Perfect for salads, sauces, and sandwiches.', 4.99, 'Vegetables', 50, 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop', true, NOW() - INTERVAL '40 days', NOW() - INTERVAL '40 days'),
(gen_random_uuid(), 'farmer_001', 'Fresh Carrots', 'Sweet and crunchy organic carrots. Great for cooking, juicing, or snacking.', 3.49, 'Vegetables', 75, 'https://images.unsplash.com/photo-1447175008436-170170724a19?w=400&h=300&fit=crop', true, NOW() - INTERVAL '38 days', NOW() - INTERVAL '38 days'),
(gen_random_uuid(), 'farmer_001', 'Green Bell Peppers', 'Crisp and flavorful green bell peppers. Perfect for stir-fries, salads, and stuffing.', 2.99, 'Vegetables', 40, 'https://images.unsplash.com/photo-1525609004556-c46a7d9b2c8b?w=400&h=300&fit=crop', true, NOW() - INTERVAL '35 days', NOW() - INTERVAL '35 days'),

-- Lisa Organic's Products (Fruits)
(gen_random_uuid(), 'farmer_002', 'Organic Strawberries', 'Sweet and juicy organic strawberries. Picked fresh daily and perfect for desserts or snacking.', 6.99, 'Fruits', 30, 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop', true, NOW() - INTERVAL '35 days', NOW() - INTERVAL '35 days'),
(gen_random_uuid(), 'farmer_002', 'Fresh Apples', 'Crisp and sweet apples from our orchard. Available in multiple varieties including Gala, Fuji, and Honeycrisp.', 4.49, 'Fruits', 100, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop', true, NOW() - INTERVAL '32 days', NOW() - INTERVAL '32 days'),
(gen_random_uuid(), 'farmer_002', 'Organic Blueberries', 'Plump and flavorful organic blueberries. Rich in antioxidants and perfect for smoothies or baking.', 8.99, 'Fruits', 25, 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&h=300&fit=crop', true, NOW() - INTERVAL '30 days', NOW() - INTERVAL '30 days'),

-- Mark Fresh's Products (Mixed)
(gen_random_uuid(), 'farmer_003', 'Fresh Eggs', 'Farm-fresh eggs from free-range chickens. Rich in protein and perfect for breakfast or baking.', 5.99, 'Mixed', 60, 'https://images.unsplash.com/photo-1486218119243-13883505764c?w=400&h=300&fit=crop', true, NOW() - INTERVAL '30 days', NOW() - INTERVAL '30 days'),
(gen_random_uuid(), 'farmer_003', 'Organic Honey', 'Pure, raw honey from our own beehives. Natural sweetener with health benefits.', 12.99, 'Mixed', 20, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=300&fit=crop', true, NOW() - INTERVAL '28 days', NOW() - INTERVAL '28 days'),
(gen_random_uuid(), 'farmer_003', 'Fresh Milk', 'Whole milk from grass-fed cows. Rich and creamy, perfect for drinking or cooking.', 4.49, 'Mixed', 40, 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop', true, NOW() - INTERVAL '25 days', NOW() - INTERVAL '25 days'),

-- Anna Local's Products (Herbs)
(gen_random_uuid(), 'farmer_004', 'Fresh Basil', 'Aromatic fresh basil leaves. Perfect for Italian dishes, pesto, or garnishing.', 3.99, 'Herbs', 35, 'https://images.unsplash.com/photo-1603046891744-76e6300f82ca?w=400&h=300&fit=crop', true, NOW() - INTERVAL '25 days', NOW() - INTERVAL '25 days'),
(gen_random_uuid(), 'farmer_004', 'Organic Rosemary', 'Fresh rosemary sprigs. Great for seasoning meats, potatoes, and Mediterranean dishes.', 2.99, 'Herbs', 45, 'https://images.unsplash.com/photo-1515589662-9d3c137331d1?w=400&h=300&fit=crop', true, NOW() - INTERVAL '22 days', NOW() - INTERVAL '22 days'),
(gen_random_uuid(), 'farmer_004', 'Fresh Mint', 'Refreshing mint leaves. Perfect for teas, cocktails, and Middle Eastern cuisine.', 2.49, 'Herbs', 50, 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop', true, NOW() - INTERVAL '20 days', NOW() - INTERVAL '20 days'),

-- James Farm's Products (Grains)
(gen_random_uuid(), 'farmer_005', 'Whole Wheat Flour', 'Stone-ground whole wheat flour. Perfect for bread baking and healthy cooking.', 3.99, 'Grains', 80, 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', true, NOW() - INTERVAL '20 days', NOW() - INTERVAL '20 days'),
(gen_random_uuid(), 'farmer_005', 'Organic Quinoa', 'Premium organic quinoa. High in protein and perfect for healthy meals.', 7.99, 'Grains', 60, 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop', true, NOW() - INTERVAL '18 days', NOW() - INTERVAL '18 days'),
(gen_random_uuid(), 'farmer_005', 'Fresh Corn', 'Sweet yellow corn on the cob. Picked fresh and perfect for grilling or boiling.', 1.99, 'Grains', 120, 'https://images.unsplash.com/photo-1601593768790-76ac3c8b5b8b?w=400&h=300&fit=crop', true, NOW() - INTERVAL '15 days', NOW() - INTERVAL '15 days');

-- Insert sample orders
INSERT INTO orders (id, buyer_id, product_id, quantity, total_price, status, created_at, updated_at) VALUES
-- Recent orders (pending/confirmed)
(gen_random_uuid(), 'user_003', (SELECT id FROM products WHERE name = 'Organic Tomatoes' LIMIT 1), 2, 9.98, 'pending', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
(gen_random_uuid(), 'user_004', (SELECT id FROM products WHERE name = 'Fresh Strawberries' LIMIT 1), 1, 6.99, 'confirmed', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'),
(gen_random_uuid(), 'user_005', (SELECT id FROM products WHERE name = 'Fresh Eggs' LIMIT 1), 3, 17.97, 'shipped', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
(gen_random_uuid(), 'user_001', (SELECT id FROM products WHERE name = 'Organic Honey' LIMIT 1), 1, 12.99, 'delivered', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
(gen_random_uuid(), 'user_002', (SELECT id FROM products WHERE name = 'Fresh Basil' LIMIT 1), 2, 7.98, 'delivered', NOW() - INTERVAL '7 days', NOW() - INTERVAL '7 days'),

-- Older orders (delivered/cancelled)
(gen_random_uuid(), 'user_003', (SELECT id FROM products WHERE name = 'Fresh Carrots' LIMIT 1), 1, 3.49, 'delivered', NOW() - INTERVAL '10 days', NOW() - INTERVAL '10 days'),
(gen_random_uuid(), 'user_004', (SELECT id FROM products WHERE name = 'Organic Blueberries' LIMIT 1), 2, 17.98, 'delivered', NOW() - INTERVAL '12 days', NOW() - INTERVAL '12 days'),
(gen_random_uuid(), 'user_005', (SELECT id FROM products WHERE name = 'Whole Wheat Flour' LIMIT 1), 1, 3.99, 'cancelled', NOW() - INTERVAL '15 days', NOW() - INTERVAL '15 days'),
(gen_random_uuid(), 'user_001', (SELECT id FROM products WHERE name = 'Fresh Apples' LIMIT 1), 3, 13.47, 'delivered', NOW() - INTERVAL '18 days', NOW() - INTERVAL '18 days'),
(gen_random_uuid(), 'user_002', (SELECT id FROM products WHERE name = 'Fresh Milk' LIMIT 1), 2, 8.98, 'delivered', NOW() - INTERVAL '20 days', NOW() - INTERVAL '20 days');

-- Display seed data summary
SELECT 'Seed Data Summary' as info;
SELECT 'Users created:' as category, COUNT(*) as count FROM user_profiles
UNION ALL
SELECT 'Farmers:' as category, COUNT(*) as count FROM user_profiles WHERE role = 'farmer'
UNION ALL
SELECT 'Admins:' as category, COUNT(*) as count FROM user_profiles WHERE role = 'admin'
UNION ALL
SELECT 'Farmer requests:' as category, COUNT(*) as count FROM farmer_requests
UNION ALL
SELECT 'Products:' as category, COUNT(*) as count FROM products
UNION ALL
SELECT 'Orders:' as category, COUNT(*) as count FROM orders;

-- Display sample data for verification
SELECT 'Sample Users:' as info;
SELECT id, email, full_name, role FROM user_profiles LIMIT 5;

SELECT 'Sample Products:' as info;
SELECT p.name, p.price, p.category, p.stock_quantity, u.full_name as farmer_name 
FROM products p 
JOIN user_profiles u ON p.farmer_id = u.id 
LIMIT 5;

SELECT 'Sample Orders:' as info;
SELECT o.id, o.status, o.total_price, o.created_at, u.full_name as buyer_name, p.name as product_name
FROM orders o
JOIN user_profiles u ON o.buyer_id = u.id
JOIN products p ON o.product_id = p.id
LIMIT 5; 