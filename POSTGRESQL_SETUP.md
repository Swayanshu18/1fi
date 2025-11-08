# PostgreSQL Setup for Windows

## Option 1: Install PostgreSQL (Recommended)

### Download and Install

1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer
3. During installation:
   - Remember the password you set for the `postgres` user
   - Keep the default port (5432)
   - Install pgAdmin (GUI tool) when prompted

### Add PostgreSQL to PATH

1. Open System Environment Variables:
   - Press `Win + X` → System → Advanced System Settings
   - Click "Environment Variables"

2. Under "System variables", find "Path" and click "Edit"

3. Add these two paths (adjust version number if different):
   ```
   C:\Program Files\PostgreSQL\16\bin
   C:\Program Files\PostgreSQL\16\lib
   ```

4. Click OK to save

5. **Restart your terminal/PowerShell** for changes to take effect

### Create Database

Open a NEW PowerShell window and run:

```powershell
# Test if psql works
psql --version

# Create database (will ask for password)
psql -U postgres -c "CREATE DATABASE emi_store"
```

## Option 2: Use Docker (Alternative)

If you have Docker installed:

```powershell
# Run PostgreSQL in Docker
docker run --name postgres-emi -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres

# Create database
docker exec -it postgres-emi psql -U postgres -c "CREATE DATABASE emi_store"
```

## Option 3: Use Cloud Database (Easiest)

Use a free cloud PostgreSQL database:

### Neon (Recommended - Free Tier)

1. Go to https://neon.tech
2. Sign up for free account
3. Create a new project
4. Create database named `emi_store`
5. Copy the connection string
6. Paste it in `.env.local`:
   ```
   DATABASE_URL=postgresql://user:password@ep-xxx.region.aws.neon.tech/emi_store?sslmode=require
   ```

### Supabase

1. Go to https://supabase.com
2. Create new project
3. Go to Settings → Database
4. Copy Connection String (URI format)
5. Update `.env.local` with the connection string

## After Setup

Once PostgreSQL is ready:

```bash
# Navigate to project
cd d:\1fi\emi-store

# Install dependencies (if not done)
npm install

# Setup database schema
npm run db:setup

# Seed database with sample data
npm run db:seed

# Start development server
npm run dev
```

Visit http://localhost:3000

## Verify Database

Check if data was inserted correctly:

```powershell
# Connect to database
psql -U postgres -d emi_store

# List tables
\dt

# Count products
SELECT COUNT(*) FROM products;

# Count variants
SELECT COUNT(*) FROM product_variants;

# Count EMI plans
SELECT COUNT(*) FROM emi_plans;

# Exit
\q
```

Expected counts:
- Products: 3
- Product Variants: 8
- EMI Plans: 40

## Troubleshooting

### "psql is not recognized"

**Solution:** PostgreSQL is not installed or not in PATH. Try:
1. Restart terminal after adding to PATH
2. Or use full path: `"C:\Program Files\PostgreSQL\16\bin\psql" --version`
3. Or use cloud database (Option 3)

### "password authentication failed"

**Solution:** Wrong password. Use the password you set during PostgreSQL installation.

### "database emi_store already exists"

**Solution:** Database already created. Skip the CREATE DATABASE step and proceed with:
```bash
npm run db:setup
npm run db:seed
```

### Connection timeout

**Solution:**
1. Check if PostgreSQL service is running:
   - Press `Win + R`, type `services.msc`
   - Find "postgresql-x64-16" (or similar)
   - Ensure it's "Running"
   - If not, right-click → Start

2. Or restart the service:
   ```powershell
   # In PowerShell (as Administrator)
   Restart-Service postgresql-x64-16
   ```

## Quick Cloud Setup (No Installation Needed)

For fastest setup without installing PostgreSQL:

1. **Use Neon.tech** (free, no credit card):
   - Sign up at https://neon.tech
   - Create project → Create database `emi_store`
   - Copy connection string

2. **Update .env.local**:
   ```
   DATABASE_URL=your_neon_connection_string_here
   ```

3. **Setup and run**:
   ```bash
   npm run db:setup
   npm run db:seed
   npm run dev
   ```

Done! No PostgreSQL installation needed.
