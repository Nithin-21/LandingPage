# 🚀 Deployment Guide

## Quick Deployment Options

### 🟢 Option 1: Vercel (Recommended - Free & Easy)

#### Step 1: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub, GitLab, or email
3. Click "Create New Project"

#### Step 2: Connect Repository
1. Select your GitHub repository
2. Choose "Import Project"
3. Vercel auto-detects it's a Vite project
4. Click "Deploy"

#### Result
✅ Your site is live on `yourproject.vercel.app`  
✅ Auto-deploys on git push  
✅ Free SSL/HTTPS  
✅ Global CDN  
✅ Analytics included  

### 🟣 Option 2: Netlify (Free & Easy)

#### Step 1: Create Netlify Account
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"

#### Step 2: Configure Settings
1. Select repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click "Deploy site"

#### Result
✅ Your site is live on `yourproject.netlify.app`  
✅ Automatic deployments  
✅ Free SSL/HTTPS  
✅ Form handling built-in  
✅ Continuous Integration  

### 🔵 Option 3: GitHub Pages (Free)

#### Step 1: Update vite.config.ts
If using GitHub Pages, add to `vite.config.ts`:
```typescript
export default {
  base: '/repository-name/',
}
```

#### Step 2: Deploy
```bash
npm run build
git add dist/
git commit -m "Deploy"
git push
```

#### Step 3: Enable GitHub Pages
1. Go to repository settings
2. Find "GitHub Pages" section
3. Select "Deploy from a branch"
4. Choose `main` branch, `/root` folder
5. Save

#### Result
✅ Your site is live on `username.github.io/repo-name`  
✅ Updates on git push  
✅ Free hosting  

### 🟡 Option 4: Traditional Hosting (Bluehost, GoDaddy, etc.)

#### Step 1: Build Locally
```bash
npm run build
```

#### Step 2: Upload Files
1. Connect via FTP using FileZilla or similar
2. Upload contents of `dist/` folder to `public_html/`
3. Set index.html as default document

#### Step 3: Configure .htaccess
Create `.htaccess` in root:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### Result
✅ Your site is live on your domain  
✅ Full control  
✅ Own server management  

---

## Detailed Deployment Steps

### For Vercel (Step-by-Step)

1. **Prepare Your Code**
   ```bash
   git add .
   git commit -m "Final version for deployment"
   git push origin main
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Click "New Project"

3. **Import Git Repository**
   - Select your GitHub account
   - Choose the landing-page repository
   - Click "Import"

4. **Configure Project**
   - Framework: Vite (auto-selected)
   - Build Command: `npm run build` (default)
   - Output Directory: `dist` (default)
   - Install Command: `npm install` (default)

5. **Add Environment Variables** (if needed)
   - Skip for now (optional for later)

6. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes

7. **Get Your URL**
   - You'll see `yourproject.vercel.app`
   - Share this with clients!

8. **Setup Custom Domain** (Optional)
   - Go to Settings
   - Add custom domain
   - Update DNS records
   - Wait 10-60 minutes for propagation

### For Netlify (Step-by-Step)

1. **Prepare Your Code**
   ```bash
   git add .
   git commit -m "Ready to deploy"
   git push origin main
   ```

2. **Go to Netlify**
   - Visit https://netlify.com
   - Sign up/Login

3. **Connect Repository**
   - Click "New site from Git"
   - Choose GitHub
   - Select your landing-page repo

4. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

5. **Wait for Build**
   - Builds automatically
   - See build logs in real-time

6. **Get Your URL**
   - `random-name.netlify.app`
   - Ready to use!

7. **Setup Custom Domain**
   - Domain settings
   - Add custom domain
   - Update DNS

---

## Pre-Deployment Checklist

### Content Updates
- [ ] Update company name/logo
- [ ] Update hero headline
- [ ] Update service descriptions
- [ ] Update pricing
- [ ] Update testimonials
- [ ] Update footer links
- [ ] Update contact form handler

### Technical Checks
- [ ] Run `npm run build` - no errors
- [ ] Test locally with `npm run dev`
- [ ] Check on mobile device
- [ ] Test form submission
- [ ] Check all links work
- [ ] Verify images load
- [ ] Check animations smooth

### SEO & Meta
- [ ] Update page title in index.html
- [ ] Update meta description
- [ ] Add Google Analytics
- [ ] Setup Google Search Console
- [ ] Create sitemap.xml
- [ ] Create robots.txt

### Security
- [ ] Enable HTTPS (automatic on Vercel/Netlify)
- [ ] Set security headers
- [ ] Add CSP policy
- [ ] Validate form inputs

---

## Post-Deployment Tasks

### Day 1
- [ ] Verify site is live
- [ ] Test on multiple devices
- [ ] Test form submission
- [ ] Check page load speed
- [ ] Test on different browsers

### Week 1
- [ ] Monitor analytics
- [ ] Check for errors
- [ ] Test form emails
- [ ] Share with clients
- [ ] Get feedback

### Month 1
- [ ] Monitor conversions
- [ ] Update content if needed
- [ ] Add more testimonials
- [ ] Check SEO rankings
- [ ] Optimize based on analytics

---

## Setup Custom Domain

### If Using Vercel

1. Go to Project Settings
2. Click "Domains"
3. Enter your domain (e.g., mycompany.com)
4. Click "Add"
5. Update DNS:
   - Go to domain registrar (GoDaddy, Namecheap, etc.)
   - Find DNS settings
   - Change nameservers to Vercel's:
     - ns1.vercel-dns.com
     - ns2.vercel-dns.com
6. Wait 24-48 hours for propagation
7. Vercel auto-provides SSL

### If Using Netlify

1. Go to Site Settings
2. Click "Domain management"
3. Click "Add domain"
4. Enter your domain
5. Update nameservers:
   - dns1.p01.nsone.net
   - dns2.p01.nsone.net
   - dns3.p01.nsone.net
   - dns4.p01.nsone.net
6. Wait for DNS propagation
7. Netlify auto-provides SSL

---

## Form Handling Setup

### Option 1: Netlify Forms (Easiest)
Already works! Netlify automatically handles forms.

Steps:
1. Deploy to Netlify
2. Netlify detects the form
3. Go to Forms in dashboard
4. Set notification email

### Option 2: Formspree (Recommended)

1. Visit [formspree.io](https://formspree.io)
2. Sign up
3. Create new form
4. Get your form endpoint
5. Update `src/landing.ts`:
   ```typescript
   const response = await fetch('https://formspree.io/f/YOUR_ID', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(data)
   });
   ```

### Option 3: SendGrid

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Create API key
3. Update form handler in `src/main.ts`
4. Send emails on form submission

---

## Performance Optimization

### Build Optimization
```bash
npm run build
```

Result:
- CSS: 14.5 KB (gzipped: 3.16 KB)
- JS: 18.09 KB (gzipped: 5.10 KB)
- Total: ~22 KB

### Vercel Performance
- Static file serving: Ultra-fast
- Automatic compression
- Global CDN
- Image optimization available

### Netlify Performance
- Automatic minification
- Gzip compression
- Asset optimization
- CDN included

### General Tips
- ✅ Already optimized
- ✅ No heavy libraries
- ✅ Efficient CSS
- ✅ Minimal JavaScript
- ✅ No unused dependencies

---

## Monitoring & Analytics

### Google Analytics Setup

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create new property
3. Get tracking code
4. Add to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_ID');
   </script>
   ```

### Vercel Analytics
- Automatic with Vercel
- Go to Analytics tab
- See page views, visitor data

### Netlify Analytics
- Paid add-on
- Or use Google Analytics (free)

### Key Metrics to Track
- Page views
- Bounce rate
- Time on page
- Form submissions
- Traffic sources
- Device types

---

## Troubleshooting Deployment

### Build Failed
```
Check: npm run build locally
Look for TypeScript errors
Check console for details
```

### Site Shows 404
```
Check: dist/ folder exists
Check: Build command correct
Check: Public directory set to "dist"
```

### Styles Missing
```
Check: CSS file building correctly
Check: Import paths in main.ts
Clear browser cache (Ctrl+Shift+Delete)
```

### Form Not Working
```
Check: Form action set correctly
Check: Browser console for errors
Check: Form handler in main.ts
```

### Slow Loading
```
Check: File sizes in network tab
Check: CDN is active
Check: No large images
```

---

## Updating After Deployment

### Quick Updates

#### Change Content
1. Edit files (landing.ts, style.css)
2. Run `git add .`
3. Run `git commit -m "Update content"`
4. Run `git push origin main`
5. Site auto-deploys (1-2 minutes)

#### Emergency Fixes
- Vercel/Netlify rollback available in settings
- Deploy previous version if needed
- Usually takes < 1 minute

### Regular Updates
- Update testimonials monthly
- Update services as needed
- Add new case studies
- Keep content fresh

---

## Security Checklist

- [x] HTTPS enabled (automatic)
- [x] No hardcoded secrets
- [x] Form inputs validated
- [x] No SQL injection vectors
- [x] CSP headers recommended
- [x] Regular backups
- [x] Git history preserved

---

## Cost Breakdown

### Vercel
- **Hosting**: Free for projects < 100GB/month
- **Bandwidth**: Free
- **Custom domain**: Free
- **SSL**: Free
- **Analytics**: $20/month (optional)
- **Total**: $0-20/month

### Netlify
- **Hosting**: Free up to 300 minutes/month builds
- **Bandwidth**: Free
- **Custom domain**: Free
- **SSL**: Free
- **Analytics**: Free basic, $20/month pro
- **Total**: $0-20/month

### Traditional Hosting
- **Hosting**: $5-20/month typically
- **Domain**: $12/year
- **SSL**: $0-10/month
- **Email**: $0-5/month
- **Total**: $60-240/year

---

## Summary

### Best Option for Most People
**Vercel or Netlify** - Free, easy, professional

### Steps
1. ✅ Push code to GitHub
2. ✅ Connect to Vercel/Netlify
3. ✅ Set build command & output folder
4. ✅ Deploy
5. ✅ Add custom domain (optional)
6. ✅ Set up analytics
7. ✅ Done!

**Your site will be live in 5 minutes!** 🎉

---

**Questions? Check each platform's documentation or ask in their support chat.** 💬
