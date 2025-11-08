# Deployment Guide

This guide will help you deploy the EMI Store application to production.

## Prerequisites

- GitHub account
- Vercel account (free tier is sufficient)
- PostgreSQL database (production)

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Setup Production Database

Choose one of these PostgreSQL hosting providers:

#### A. Neon (Recommended - Free Tier Available)

1. Go to [neon.tech](https://neon.tech)
2. Sign up and create a new project
3. Create a new database named `emi_store`
4. Copy the connection string (it looks like: `postgresql://user:pass@ep-xxx.region.aws.neon.tech/emi_store`)

#### B. Supabase

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (URI format)

#### C. Railway

1. Go to [railway.app](https://railway.app)
2. Create a new project
3. Add PostgreSQL service
4. Copy the connection string from variables

### Step 2: Initialize Production Database

1. Update your local `.env.local` with production database URL temporarily:
   ```
   DATABASE_URL=your_production_database_url
   ```

2. Run setup and seed commands:
   ```bash
   npm run db:setup
   npm run db:seed
   ```

3. Restore your local `.env.local` to local database URL

### Step 3: Push to GitHub

1. Initialize git (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: EMI Store application"
   ```

2. Create a new repository on GitHub

3. Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/emi-store.git
   git branch -M main
   git push -u origin main
   ```

### Step 4: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)

2. Click "New Project"

3. Import your GitHub repository

4. Configure your project:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** .next

5. Add Environment Variables:
   - Click "Environment Variables"
   - Add: `DATABASE_URL` = `your_production_database_url`

6. Click "Deploy"

7. Wait for deployment to complete (usually 2-3 minutes)

8. Your app will be live at: `https://your-project-name.vercel.app`

### Step 5: Verify Deployment

1. Visit your deployment URL
2. Check the home page loads with products
3. Click on a product to view EMI plans
4. Test variant selection
5. Test EMI plan selection

## Option 2: Deploy to Render

### Step 1: Setup Production Database

Follow the same database setup as Option 1.

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com)

2. Click "New +" → "Web Service"

3. Connect your GitHub repository

4. Configure:
   - **Name:** emi-store
   - **Environment:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`

5. Add Environment Variable:
   - `DATABASE_URL` = `your_production_database_url`

6. Click "Create Web Service"

7. Your app will be live at: `https://emi-store.onrender.com`

## Option 3: Deploy to Railway

### Step 1: Deploy Database and App Together

1. Go to [railway.app](https://railway.app)

2. Click "New Project"

3. Select "Deploy from GitHub repo"

4. Choose your repository

5. Add PostgreSQL:
   - Click "New"
   - Select "Database" → "Add PostgreSQL"

6. Add Environment Variables:
   - Railway will automatically create `DATABASE_URL`
   - Verify it's connected correctly

7. Setup database:
   - Open Railway CLI or use Railway's console
   - Run: `npm run db:setup`
   - Run: `npm run db:seed`

8. Your app will be live at: `https://your-project.up.railway.app`

## Post-Deployment Checklist

- [ ] Application loads without errors
- [ ] Products are displayed on home page
- [ ] Product detail pages work
- [ ] EMI plans load correctly
- [ ] Variant selection works
- [ ] EMI plan selection works
- [ ] API endpoints return correct data
- [ ] Images load properly
- [ ] Mobile responsive design works

## Environment Variables Reference

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `DATABASE_URL` | Yes | PostgreSQL connection string | `postgresql://user:pass@host:5432/emi_store` |
| `NEXT_PUBLIC_API_URL` | No | API base URL (auto-detected) | `https://your-app.vercel.app` |

## Troubleshooting

### Issue: Database connection fails

**Solution:**
1. Verify `DATABASE_URL` is correctly set in environment variables
2. Check if database is accessible from deployment platform
3. Ensure database user has correct permissions
4. Check if IP whitelist is configured (for some providers)

### Issue: Build fails

**Solution:**
1. Check build logs for specific errors
2. Verify all dependencies are in `package.json`
3. Ensure TypeScript types are correct
4. Try building locally first: `npm run build`

### Issue: API returns 500 error

**Solution:**
1. Check application logs
2. Verify database is seeded with data
3. Test API endpoints directly
4. Check database connection string

### Issue: Products not displaying

**Solution:**
1. Verify database is seeded: `npm run db:seed`
2. Check API endpoint: `/api/products`
3. Inspect browser console for errors
4. Verify database connection

## Custom Domain Setup (Optional)

### On Vercel:

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for DNS propagation (up to 48 hours)

### On Render:

1. Go to Settings → Custom Domain
2. Add your domain
3. Configure DNS records
4. Enable HTTPS

## Monitoring and Logs

### Vercel:
- View logs: Project → Deployments → Click deployment → Runtime Logs
- View analytics: Project → Analytics

### Render:
- View logs: Service → Logs tab
- View metrics: Service → Metrics tab

### Railway:
- View logs: Project → Service → Logs
- View metrics: Project → Service → Metrics

## Continuous Deployment

All platforms support automatic deployments:

1. **Vercel:** Automatically deploys on every push to main branch
2. **Render:** Automatically deploys on every push to main branch
3. **Railway:** Automatically deploys on every push to main branch

To disable automatic deployments, check platform-specific settings.

## Rollback Procedure

### Vercel:
1. Go to Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

### Render:
1. Manual redeployment required
2. Revert git commit and push

### Railway:
1. Go to Deployments
2. Select previous deployment
3. Click "Redeploy"

## Performance Optimization

1. **Enable caching:**
   - Next.js automatically caches API routes
   - Configure cache headers if needed

2. **Database optimization:**
   - Ensure indexes are created
   - Monitor slow queries
   - Use connection pooling

3. **Image optimization:**
   - Use Next.js Image component
   - Consider CDN for images
   - Compress images before upload

## Security Best Practices

1. **Environment Variables:**
   - Never commit `.env.local` to git
   - Use platform-specific secret management

2. **Database:**
   - Use strong passwords
   - Enable SSL connections
   - Whitelist IPs if possible

3. **API Security:**
   - Implement rate limiting
   - Add authentication for sensitive endpoints
   - Validate input data

## Support

If you encounter issues:

1. Check deployment platform logs
2. Verify environment variables
3. Test locally first
4. Check database connectivity
5. Review error messages carefully

## Cost Estimation

### Free Tier (Sufficient for Assignment):
- **Vercel:** Free (100GB bandwidth)
- **Neon:** Free (3GB storage)
- **Total:** $0/month

### Production (If scaling):
- **Vercel Pro:** $20/month
- **Neon Pro:** $19/month
- **Total:** ~$39/month

## Next Steps

After successful deployment:

1. Share deployment URL
2. Record demo video
3. Update README.md with live URL
4. Submit assignment form
