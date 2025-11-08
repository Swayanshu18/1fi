-- Run this in psql connected to emi_store database
-- To connect: psql -U postgres -d emi_store

-- Drop existing tables if they exist
DROP TABLE IF EXISTS emi_plans CASCADE;
DROP TABLE IF EXISTS product_variants CASCADE;
DROP TABLE IF EXISTS products CASCADE;

-- Products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  brand VARCHAR(100) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Product variants table
CREATE TABLE product_variants (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  storage VARCHAR(50),
  color VARCHAR(50),
  mrp DECIMAL(10, 2) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  stock_quantity INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- EMI plans table
CREATE TABLE emi_plans (
  id SERIAL PRIMARY KEY,
  variant_id INTEGER REFERENCES product_variants(id) ON DELETE CASCADE,
  tenure_months INTEGER NOT NULL,
  monthly_payment DECIMAL(10, 2) NOT NULL,
  interest_rate DECIMAL(5, 2) NOT NULL,
  processing_fee DECIMAL(10, 2) DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL,
  cashback_amount DECIMAL(10, 2) DEFAULT 0,
  cashback_description TEXT,
  plan_name VARCHAR(100),
  plan_description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_product_variants_product_id ON product_variants(product_id);
CREATE INDEX idx_emi_plans_variant_id ON emi_plans(variant_id);

-- Insert Products
INSERT INTO products (name, slug, brand, category, description) VALUES
('iPhone 17 Pro', 'iphone-17-pro', 'Apple', 'Smartphones', 'Latest iPhone with Pro features, A19 Pro chip, and advanced camera system'),
('Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'Samsung', 'Smartphones', 'Premium Android flagship with S Pen, 200MP camera, and powerful performance'),
('MacBook Pro 16"', 'macbook-pro-16', 'Apple', 'Laptops', 'Professional laptop with M4 Pro chip, stunning display, and all-day battery life');

-- Insert iPhone variants
INSERT INTO product_variants (product_id, name, storage, color, mrp, price, image_url, stock_quantity) VALUES
(1, '256GB Silver', '256GB', 'Silver', 134900, 129900, 'https://images.unsplash.com/photo-1592286927505-2fd1364c8060?w=800', 15),
(1, '512GB Space Black', '512GB', 'Space Black', 154900, 149900, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800', 10),
(1, '1TB Gold', '1TB', 'Gold', 174900, 169900, 'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=800', 8);

-- Insert Samsung variants
INSERT INTO product_variants (product_id, name, storage, color, mrp, price, image_url, stock_quantity) VALUES
(2, '256GB Titanium Gray', '256GB', 'Titanium Gray', 129999, 124999, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', 20),
(2, '512GB Titanium Black', '512GB', 'Titanium Black', 139999, 134999, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', 12),
(2, '1TB Titanium Violet', '1TB', 'Titanium Violet', 159999, 154999, 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800', 7);

-- Insert MacBook variants
INSERT INTO product_variants (product_id, name, storage, color, mrp, price, image_url, stock_quantity) VALUES
(3, 'M4 Pro 512GB Space Gray', '512GB', 'Space Gray', 249900, 239900, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 10),
(3, 'M4 Pro 1TB Silver', '1TB', 'Silver', 279900, 269900, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800', 8);

-- Insert EMI Plans for variant 1 (iPhone 256GB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(1, 3, 43300, 0, 0, 129900, 2598, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(1, 6, 21650, 0, 0, 129900, 3897, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(1, 9, 15182, 5, 0, 136395, 3248, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(1, 12, 11692, 8, 0, 140292, 2598, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(1, 18, 8077, 12, 0, 145488, 1949, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 2 (iPhone 512GB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(2, 3, 49967, 0, 0, 149900, 2998, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(2, 6, 24983, 0, 0, 149900, 4497, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(2, 9, 17511, 5, 0, 157395, 3748, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(2, 12, 13492, 8, 0, 161892, 2998, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(2, 18, 9318, 12, 0, 167888, 2249, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 3 (iPhone 1TB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(3, 3, 56633, 0, 0, 169900, 3398, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(3, 6, 28317, 0, 0, 169900, 5097, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(3, 9, 19844, 5, 0, 178395, 4248, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(3, 12, 15292, 8, 0, 183492, 3398, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(3, 18, 10560, 12, 0, 190288, 2549, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 4 (Samsung 256GB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(4, 3, 41666, 0, 0, 124999, 2500, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(4, 6, 20833, 0, 0, 124999, 3750, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(4, 9, 14583, 5, 0, 131249, 3125, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(4, 12, 11250, 8, 0, 134999, 2500, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(4, 18, 7778, 12, 0, 139999, 1875, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 5 (Samsung 512GB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(5, 3, 44999, 0, 0, 134999, 2700, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(5, 6, 22500, 0, 0, 134999, 4050, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(5, 9, 15750, 5, 0, 141749, 3375, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(5, 12, 12150, 8, 0, 145799, 2700, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(5, 18, 8398, 12, 0, 151199, 2025, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 6 (Samsung 1TB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(6, 3, 51666, 0, 0, 154999, 3100, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(6, 6, 25833, 0, 0, 154999, 4650, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(6, 9, 18083, 5, 0, 162749, 3875, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(6, 12, 13950, 8, 0, 167399, 3100, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(6, 18, 9638, 12, 0, 173599, 2325, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 7 (MacBook 512GB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(7, 3, 79967, 0, 0, 239900, 4798, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(7, 6, 39983, 0, 0, 239900, 7197, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(7, 9, 27994, 5, 0, 251895, 5998, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(7, 12, 21592, 8, 0, 259092, 4798, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(7, 18, 14915, 12, 0, 268688, 3599, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Insert EMI Plans for variant 8 (MacBook 1TB)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, plan_description) VALUES
(8, 3, 89967, 0, 0, 269900, 5398, '2% cashback', 'Backed by Mutual Funds', '0% interest with 2% cashback'),
(8, 6, 44983, 0, 0, 269900, 8097, '3% cashback', 'Backed by Mutual Funds', '0% interest with 3% cashback'),
(8, 9, 31494, 5, 0, 283395, 6748, '2.5% cashback', 'Backed by Mutual Funds', '5% interest with 2.5% cashback'),
(8, 12, 24292, 8, 0, 291492, 5398, '2% cashback', 'Backed by Mutual Funds', '8% interest with 2% cashback'),
(8, 18, 16782, 12, 0, 302288, 4049, '1.5% cashback', 'Backed by Mutual Funds', '12% interest with 1.5% cashback');

-- Verify data
SELECT COUNT(*) as product_count FROM products;
SELECT COUNT(*) as variant_count FROM product_variants;
SELECT COUNT(*) as emi_plan_count FROM emi_plans;
