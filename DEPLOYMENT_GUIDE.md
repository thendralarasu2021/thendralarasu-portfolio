# 🚀 Deployment Guide - Next.js Portfolio

Complete guide to deploy your Next.js portfolio to various platforms.

## 📋 Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [GitHub Pages](#github-pages)
4. [Railway](#railway)
5. [Render](#render)

---

## ⚡ Vercel (Recommended)

Vercel is the company behind Next.js and provides the best deployment experience.

### Method 1: GitHub Integration (Easiest)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "Add New Project"
   - Import your repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Done!**
   - Your site is live at `https://your-project.vercel.app`
   - Auto-deploys on every push to main

### Method 2: Vercel CLI

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Production Deploy**
```bash
vercel --prod
```

### Custom Domain (Vercel)

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`
   
   OR
   
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

---

## 🌐 Netlify

### Method 1: GitHub Integration

1. **Push to GitHub** (same as Vercel)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub
   - Select your repository

3. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Deploy"

### Method 2: Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build your site**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod
```

### Important: Next.js on Netlify

Add `netlify.toml` to your project root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

Install the plugin:
```bash
npm install -D @netlify/plugin-nextjs
```

---

## 🐙 GitHub Pages

**Note:** GitHub Pages doesn't natively support Next.js SSR. You need to export as static.

1. **Update next.config.js**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/your-repo-name', // Only if not using custom domain
}

module.exports = nextConfig
```

2. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

3. **Update package.json**
```json
{
  "scripts": {
    "deploy": "next build && touch out/.nojekyll && gh-pages -d out -t true"
  }
}
```

4. **Deploy**
```bash
npm run deploy
```

5. **Enable GitHub Pages**
   - Go to repo Settings → Pages
   - Source: `gh-pages` branch
   - Save

Your site will be at: `https://yourusername.github.io/repo-name`

---

## 🚂 Railway

1. **Push to GitHub**

2. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Auto-Detection**
   - Railway auto-detects Next.js
   - Builds and deploys automatically

4. **Custom Domain**
   - Go to Settings → Domains
   - Add custom domain
   - Update DNS records

---

## 🎨 Render

1. **Push to GitHub**

2. **Create Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect GitHub repository

3. **Configure**
   - Name: `your-portfolio`
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start`

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment

---

## 🔧 Environment Variables

### For All Platforms:

If you have environment variables, add them in:

**Vercel:**
- Settings → Environment Variables

**Netlify:**
- Site settings → Build & deploy → Environment

**Railway:**
- Variables tab

**Render:**
- Environment → Environment Variables

Example `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## ✅ Pre-Deployment Checklist

- [ ] All personal information updated
- [ ] Test locally: `npm run build && npm run start`
- [ ] No console errors
- [ ] All links work
- [ ] Images load properly
- [ ] Responsive on all devices
- [ ] Forms work (if any)
- [ ] Social media links correct
- [ ] Meta tags updated
- [ ] Environment variables set

---

## 🐛 Common Issues

### Build Fails

**Issue:** Build command fails
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading

**Issue:** Images don't load in production

**Solution:** 
- Use Next.js Image component properly
- Or set `images.unoptimized = true` in `next.config.js`

### 404 on Refresh

**Issue:** Page shows 404 when refreshing

**Solution:** This shouldn't happen with Next.js. Check:
- Deployment platform supports Next.js
- Using correct build command
- Not using static export for dynamic routes

### Environment Variables Not Working

**Issue:** Env vars undefined in production

**Solution:**
- Make sure they start with `NEXT_PUBLIC_` for client-side
- Add them in platform's environment settings
- Redeploy after adding

---

## 📊 Performance Optimization

### 1. Image Optimization
```typescript
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="Description"
  width={500}
  height={300}
  priority // For above-the-fold images
/>
```

### 2. Font Optimization
Already done with `next/font/google`

### 3. Enable Caching
Vercel and Netlify handle this automatically

### 4. Analyze Bundle
```bash
npm install @next/bundle-analyzer

# Update next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Run analysis
ANALYZE=true npm run build
```

---

## 🔄 Continuous Deployment

All platforms support automatic deployment:

1. Push code to GitHub
2. Platform detects changes
3. Automatically builds and deploys
4. Your site updates in minutes

---

## 🎯 Post-Deployment

After deploying:

1. **Test everything**
   - All pages load
   - Forms work
   - Links functional
   - Images display

2. **Set up analytics**
   - Google Analytics
   - Vercel Analytics
   - Plausible

3. **Monitor performance**
   - Use Lighthouse
   - Check Core Web Vitals
   - Test on multiple devices

4. **Set up monitoring**
   - Uptime monitoring
   - Error tracking (Sentry)

---

## 📞 Support

**Vercel:** [vercel.com/docs](https://vercel.com/docs)
**Netlify:** [docs.netlify.com](https://docs.netlify.com)
**GitHub Pages:** [pages.github.com](https://pages.github.com)
**Railway:** [docs.railway.app](https://docs.railway.app)
**Render:** [render.com/docs](https://render.com/docs)

---

**Happy Deploying! 🎉**

Your portfolio will be live and accessible to recruiters worldwide!
