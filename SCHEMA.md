# Database Schema Documentation

## Overview

The EMI Store application uses a PostgreSQL database with three main tables that handle products, variants, and EMI plans.

## Entity Relationship Diagram

```
┌─────────────────┐
│    products     │
├─────────────────┤
│ id (PK)         │
│ name            │
│ slug (UNIQUE)   │
│ brand           │
│ category        │
│ description     │
│ created_at      │
│ updated_at      │
└────────┬────────┘
         │
         │ 1:N
         │
┌────────▼──────────────┐
│  product_variants     │
├───────────────────────┤
│ id (PK)               │
│ product_id (FK)       │
│ name                  │
│ storage               │
│ color                 │
│ mrp                   │
│ price                 │
│ image_url             │
│ stock_quantity        │
│ created_at            │
│ updated_at            │
└───────────┬───────────┘
            │
            │ 1:N
            │
┌───────────▼─────────────┐
│      emi_plans          │
├─────────────────────────┤
│ id (PK)                 │
│ variant_id (FK)         │
│ tenure_months           │
│ monthly_payment         │
│ interest_rate           │
│ processing_fee          │
│ total_amount            │
│ cashback_amount         │
│ cashback_description    │
│ plan_name               │
│ plan_description        │
│ created_at              │
│ updated_at              │
└─────────────────────────┘
```

## Tables

### 1. products

Stores the main product information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique product identifier |
| name | VARCHAR(255) | NOT NULL | Product name (e.g., "iPhone 17 Pro") |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | URL-friendly identifier |
| brand | VARCHAR(100) | NOT NULL | Brand name (e.g., "Apple") |
| category | VARCHAR(100) | NOT NULL | Product category (e.g., "Smartphones") |
| description | TEXT | | Detailed product description |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record update timestamp |

**Indexes:**
- `idx_products_slug` on `slug` column

**Sample Data:**
```sql
INSERT INTO products (name, slug, brand, category, description)
VALUES ('iPhone 17 Pro', 'iphone-17-pro', 'Apple', 'Smartphones',
        'Latest iPhone with Pro features, A19 Pro chip, and advanced camera system');
```

### 2. product_variants

Stores different variants of products (storage, color options, etc.).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique variant identifier |
| product_id | INTEGER | FK → products(id) ON DELETE CASCADE | Reference to parent product |
| name | VARCHAR(255) | NOT NULL | Variant name (e.g., "256GB Silver") |
| storage | VARCHAR(50) | | Storage capacity (e.g., "256GB") |
| color | VARCHAR(50) | | Color option (e.g., "Silver") |
| mrp | DECIMAL(10, 2) | NOT NULL | Maximum Retail Price |
| price | DECIMAL(10, 2) | NOT NULL | Actual selling price |
| image_url | TEXT | | Product image URL |
| stock_quantity | INTEGER | DEFAULT 0 | Available stock |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record update timestamp |

**Indexes:**
- `idx_product_variants_product_id` on `product_id` column

**Relationships:**
- Many-to-One with `products` table
- One-to-Many with `emi_plans` table

**Sample Data:**
```sql
INSERT INTO product_variants (product_id, name, storage, color, mrp, price, image_url, stock_quantity)
VALUES (1, '256GB Silver', '256GB', 'Silver', 134900, 129900,
        'https://images.unsplash.com/photo-1592286927505-2fd1364c8060?w=800', 15);
```

### 3. emi_plans

Stores EMI payment plans for each product variant.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique EMI plan identifier |
| variant_id | INTEGER | FK → product_variants(id) ON DELETE CASCADE | Reference to product variant |
| tenure_months | INTEGER | NOT NULL | EMI duration in months |
| monthly_payment | DECIMAL(10, 2) | NOT NULL | Monthly payment amount |
| interest_rate | DECIMAL(5, 2) | NOT NULL | Interest rate percentage |
| processing_fee | DECIMAL(10, 2) | DEFAULT 0 | One-time processing fee |
| total_amount | DECIMAL(10, 2) | NOT NULL | Total amount to be paid |
| cashback_amount | DECIMAL(10, 2) | DEFAULT 0 | Cashback offered |
| cashback_description | TEXT | | Cashback details |
| plan_name | VARCHAR(100) | | Plan name (e.g., "Backed by Mutual Funds") |
| plan_description | TEXT | | Detailed plan description |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record update timestamp |

**Indexes:**
- `idx_emi_plans_variant_id` on `variant_id` column

**Relationships:**
- Many-to-One with `product_variants` table

**Sample Data:**
```sql
INSERT INTO emi_plans (variant_id, tenure_months, monthly_payment, interest_rate,
                       processing_fee, total_amount, cashback_amount,
                       cashback_description, plan_name, plan_description)
VALUES (1, 3, 43300, 0, 0, 129900, 2598, '2% cashback',
        'Backed by Mutual Funds', '0% interest with 2% cashback');
```

## Data Relationships

### Product → Variants (1:N)
- One product can have multiple variants
- Each variant belongs to exactly one product
- Cascade delete: Deleting a product deletes all its variants

### Variant → EMI Plans (1:N)
- One variant can have multiple EMI plans
- Each EMI plan belongs to exactly one variant
- Cascade delete: Deleting a variant deletes all its EMI plans

## Business Rules

1. **Pricing:**
   - `mrp` (Maximum Retail Price) should always be ≥ `price`
   - Discount = `mrp - price`

2. **EMI Calculations:**
   - `total_amount` = `price × (1 + interest_rate/100)`
   - `monthly_payment` = `total_amount / tenure_months`
   - Net payable = `total_amount - cashback_amount`

3. **Stock Management:**
   - `stock_quantity` should never be negative
   - Products with 0 stock can still be displayed but marked as "Out of Stock"

4. **URL Slugs:**
   - Must be unique across all products
   - Should be URL-friendly (lowercase, hyphen-separated)
   - Example: "iPhone 17 Pro" → "iphone-17-pro"

## Setup Instructions

### 1. Create Database

```sql
CREATE DATABASE emi_store;
```

### 2. Run Schema Migration

```bash
npm run db:setup
```

This will execute the schema creation script from `lib/db/setup.js`.

### 3. Seed Database

```bash
npm run db:seed
```

This will populate the database with sample data from `lib/db/seed.js`.

## Sample Queries

### Get all products with variants

```sql
SELECT
  p.id,
  p.name,
  p.slug,
  p.brand,
  json_agg(
    json_build_object(
      'id', pv.id,
      'name', pv.name,
      'price', pv.price
    )
  ) as variants
FROM products p
LEFT JOIN product_variants pv ON p.id = pv.product_id
GROUP BY p.id;
```

### Get product with EMI plans

```sql
SELECT
  p.name,
  pv.name as variant_name,
  ep.tenure_months,
  ep.monthly_payment,
  ep.interest_rate
FROM products p
JOIN product_variants pv ON p.id = pv.product_id
JOIN emi_plans ep ON pv.id = ep.variant_id
WHERE p.slug = 'iphone-17-pro'
ORDER BY ep.tenure_months;
```

### Get most affordable EMI for each product

```sql
SELECT DISTINCT ON (p.id)
  p.name,
  pv.name as variant_name,
  ep.monthly_payment,
  ep.tenure_months
FROM products p
JOIN product_variants pv ON p.id = pv.product_id
JOIN emi_plans ep ON pv.id = ep.variant_id
ORDER BY p.id, ep.monthly_payment ASC;
```

## Backup and Restore

### Backup Database

```bash
pg_dump -U postgres emi_store > backup.sql
```

### Restore Database

```bash
psql -U postgres emi_store < backup.sql
```

## Performance Considerations

1. **Indexes** are created on foreign keys and frequently queried columns
2. **JSON aggregation** is used in queries to reduce round trips
3. **Cascade deletes** ensure referential integrity
4. **Timestamps** help track data changes and audit trails

## Future Enhancements

Potential schema improvements:

1. Add `users` table for customer management
2. Add `orders` table to track purchases
3. Add `payments` table for payment tracking
4. Add `reviews` table for customer reviews
5. Add `images` table for multiple product images
6. Add `categories` table for better category management
7. Implement soft deletes with `deleted_at` column
