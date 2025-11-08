# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install PostgreSQL

If you don't have PostgreSQL installed:

**Windows:**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Install with default settings
- Remember your postgres user password

**Mac:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo service postgresql start
```

### Step 2: Create Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE emi_store;

# Exit
\q
```

### Step 3: Setup Project

```bash
# Navigate to project directory
cd emi-store

# Install dependencies
npm install

# Configure environment variables
# Edit .env.local and update the password
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/emi_store

# Setup database schema
npm run db:setup

# Seed database with sample data
npm run db:seed
```

### Step 4: Run Application

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📱 What You'll See

1. **Home Page** - List of 3 products (iPhone, Samsung, MacBook)
2. **Click any product** - View detailed product page with EMI plans
3. **Select a variant** - Choose storage and color options
4. **Select EMI plan** - Pick from 5 different EMI options
5. **Click Proceed** - See your selection summary

## 🎯 Features to Test

- [ ] Browse products on home page
- [ ] Click on iPhone 17 Pro
- [ ] Switch between variants (256GB, 512GB, 1TB)
- [ ] Select different EMI plans (3, 6, 9, 12, 18 months)
- [ ] Notice the pricing and cashback updates
- [ ] Try with other products (Samsung, MacBook)

## 🐛 Troubleshooting

### "Database connection error"
- Check PostgreSQL is running
- Verify password in `.env.local`
- Ensure database `emi_store` exists

### "Port 3000 already in use"
```bash
# Use different port
PORT=3001 npm run dev
```

### "Module not found errors"
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## 📚 Next Steps

1. ✅ Test the application locally
2. 📖 Read [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions
3. 🎥 Record demo video
4. 🚀 Deploy to Vercel
5. 📝 Submit assignment

## 💡 Tips

- All EMI calculations are dynamic
- Each variant has 5 EMI plans
- Cashback percentages vary by tenure
- All plans are backed by mutual funds
- Product images are from Unsplash

## 📞 Need Help?

Check these files:
- [README.md](./README.md) - Complete documentation
- [SCHEMA.md](./SCHEMA.md) - Database schema details
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide

Happy coding! 🎉
