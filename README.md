# EMI Store - Full Stack E-Commerce Application

A modern full-stack web application that displays products with multiple EMI plans backed by mutual funds. Built with Next.js 16, TypeScript, Tailwind CSS, and PostgreSQL.

## 🚀 Live Demo

[Deployed Application URL - Will be added after deployment]

## 📹 Demo Video

[Demo Video Link - Will be added]

## ✨ Features

- **Dynamic Product Catalog**: Browse multiple products with different variants
- **Flexible EMI Plans**: Multiple EMI options backed by mutual funds
- **Real-time Selection**: Interactive variant and EMI plan selection
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **SEO Optimized**: Server-side rendering with Next.js App Router
- **Type-Safe**: Built with TypeScript for better developer experience

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - UI library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Node.js** - Runtime environment
- **PostgreSQL** - Relational database

### Database
- **PostgreSQL** - Primary database
- **pg** - PostgreSQL client for Node.js

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd emi-store
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

#### Create PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE emi_store;

# Exit PostgreSQL
\q
```

#### Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
DATABASE_URL=postgresql://postgres:password@localhost:5432/emi_store
```

Replace `password` with your PostgreSQL password.

#### Initialize Database Schema

```bash
npm run db:setup
```

#### Seed Database with Sample Data

```bash
npm run db:seed
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📊 Database Schema

### Products Table
```sql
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
```

### Product Variants Table
```sql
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
```

### EMI Plans Table
```sql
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
```

## 🔌 API Endpoints

### GET /api/products
Fetches all products with their variants.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "iPhone 17 Pro",
      "slug": "iphone-17-pro",
      "brand": "Apple",
      "category": "Smartphones",
      "description": "Latest iPhone with Pro features",
      "variants": [
        {
          "id": 1,
          "name": "256GB Silver",
          "storage": "256GB",
          "color": "Silver",
          "mrp": 134900,
          "price": 129900,
          "imageUrl": "https://...",
          "stockQuantity": 15
        }
      ]
    }
  ]
}
```

### GET /api/products/[slug]
Fetches a single product with all variants and EMI plans.

**Example:** `/api/products/iphone-17-pro`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "brand": "Apple",
    "category": "Smartphones",
    "description": "Latest iPhone with Pro features",
    "variants": [...],
    "emiPlans": [
      {
        "id": 1,
        "variantId": 1,
        "tenureMonths": 3,
        "monthlyPayment": 43300,
        "interestRate": 0,
        "processingFee": 0,
        "totalAmount": 129900,
        "cashbackAmount": 2598,
        "cashbackDescription": "2% cashback",
        "planName": "Backed by Mutual Funds",
        "planDescription": "0% interest with 2% cashback"
      }
    ]
  }
}
```

## 📱 Sample Products

The application comes pre-seeded with:

1. **iPhone 17 Pro** (3 variants)
   - 256GB Silver
   - 512GB Space Black
   - 1TB Gold

2. **Samsung Galaxy S24 Ultra** (3 variants)
   - 256GB Titanium Gray
   - 512GB Titanium Black
   - 1TB Titanium Violet

3. **MacBook Pro 16"** (2 variants)
   - M4 Pro 512GB Space Gray
   - M4 Pro 1TB Silver

Each variant has 5 different EMI plans ranging from 3 to 18 months.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Import project in Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. Configure Environment Variables:
   - Add `DATABASE_URL` in Vercel dashboard
   - Use a production PostgreSQL database (e.g., Neon, Supabase, Railway)

4. Deploy:
   - Vercel will automatically build and deploy

### Database Hosting Options

For production, use a managed PostgreSQL service:
- **Neon** - [neon.tech](https://neon.tech)
- **Supabase** - [supabase.com](https://supabase.com)
- **Railway** - [railway.app](https://railway.app)
- **Heroku Postgres** - [heroku.com](https://www.heroku.com/postgres)

## 📜 Available Scripts

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Setup database schema
npm run db:setup

# Seed database with sample data
npm run db:seed

# Run linter
npm run lint
```

## 🏗️ Project Structure

```
emi-store/
├── app/
│   ├── api/
│   │   └── products/
│   │       ├── route.ts              # All products API
│   │       └── [slug]/
│   │           └── route.ts          # Single product API
│   ├── products/
│   │   └── [slug]/
│   │       └── page.tsx              # Product detail page
│   ├── globals.css                   # Global styles
│   ├── layout.tsx                    # Root layout
│   └── page.tsx                      # Home page
├── components/
│   └── ProductPageClient.tsx         # Product page client component
├── lib/
│   ├── db/
│   │   ├── db.ts                     # Database connection
│   │   ├── setup.js                  # Database schema setup
│   │   └── seed.js                   # Database seeding
│   └── types.ts                      # TypeScript types
├── .env.local                        # Environment variables (local)
├── .env.example                      # Environment variables (example)
├── next.config.js                    # Next.js configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
└── package.json                      # Dependencies and scripts
```

## 🎨 Design Features

- Clean and modern UI design
- Responsive layout for all screen sizes
- Interactive product variant selection
- Visual EMI plan comparison
- Cashback and discount highlights
- Mobile-friendly navigation
- Smooth transitions and hover effects

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/emi_store` |
| `NEXT_PUBLIC_API_URL` | API base URL (optional) | `http://localhost:3000` |

## 🐛 Troubleshooting

### Database Connection Issues

If you encounter database connection errors:

1. Verify PostgreSQL is running:
   ```bash
   psql -U postgres
   ```

2. Check your `.env.local` file has the correct credentials

3. Ensure the database exists:
   ```sql
   CREATE DATABASE emi_store;
   ```

### Port Already in Use

If port 3000 is already in use:

```bash
# Run on a different port
PORT=3001 npm run dev
```

## 📝 License

This project is created as part of a full-stack developer assignment.

## 👨‍💻 Author

[Your Name]

## 🙏 Acknowledgments

- Design inspired by Snapmint
- Built with Next.js, React, and Tailwind CSS
- Database powered by PostgreSQL
