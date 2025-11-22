# Deployment Guide

This guide covers deploying your portfolio to various hosting platforms.

## Table of Contents
1. [Vercel (Recommended)](#vercel)
2. [Netlify](#netlify)
3. [GitHub Pages](#github-pages)
4. [Railway](#railway)
5. [Custom Server](#custom-server)

---

## Vercel

Vercel is the recommended platform for deploying Vite/React applications.

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier available)

### Steps

#### Option 1: GitHub Integration (Easiest)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"

3. **Configure Custom Domain** (Optional)
   - In project settings → Domains
   - Add your domain (e.g., swatantra.com)
   - Update DNS records as instructed

#### Option 2: CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Environment Variables

Add environment variables in Vercel dashboard:
- Project Settings → Environment Variables
- Add variables from your `.env` file

---

## Netlify

### Via Git (Recommended)

1. **Push to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Deploy on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import existing project"
   - Connect your Git provider
   - Configure build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

### Via Drag & Drop

```bash
npm run build
# Drag the 'dist' folder to Netlify's deploy dropzone
```

### Via CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

### Netlify Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

---

## GitHub Pages

### Setup

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/repository-name/', // Your repo name
     plugins: [react()],
     // ... rest of config
   })
   ```

3. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Click Save

### Custom Domain with GitHub Pages

1. Add `CNAME` file in `public/`:
   ```
   yourdomain.com
   ```

2. Configure DNS:
   - Add A records pointing to GitHub's IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Or add CNAME record: `yourusername.github.io`

---

## Railway

1. **Install Railway CLI**
   ```bash
   npm i -g @railway/cli
   ```

2. **Login and Initialize**
   ```bash
   railway login
   railway init
   ```

3. **Add nixpacks.toml**
   ```toml
   [phases.build]
   cmds = ["npm install", "npm run build"]

   [phases.start]
   cmd = "npx serve dist -s -l 3000"
   ```

4. **Deploy**
   ```bash
   railway up
   ```

---

## Custom Server (VPS/Dedicated)

### Using Nginx

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload dist folder to server**
   ```bash
   scp -r dist/* user@yourserver:/var/www/portfolio/
   ```

3. **Configure Nginx** (`/etc/nginx/sites-available/portfolio`)
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/portfolio;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Compression
       gzip on;
       gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

       # Cache static assets
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

4. **Enable site and reload Nginx**
   ```bash
   sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

5. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Post-Deployment Checklist

- [ ] Test all pages and features
- [ ] Verify responsive design on mobile/tablet
- [ ] Check dark/light mode toggle
- [ ] Test contact form submission
- [ ] Verify all links work (projects, social media)
- [ ] Check page load speed (use Lighthouse)
- [ ] Test on multiple browsers
- [ ] Verify meta tags and SEO
- [ ] Set up analytics (Google Analytics, Plausible)
- [ ] Configure custom domain (if applicable)
- [ ] Set up SSL certificate
- [ ] Create sitemap.xml
- [ ] Submit to Google Search Console

---

## Troubleshooting

### Blank Page After Deployment

**Problem**: White/blank screen after deployment
**Solutions**:
- Check base path in `vite.config.js`
- Verify build succeeded without errors
- Check browser console for errors
- Ensure all assets are properly referenced

### 404 on Refresh

**Problem**: 404 error when refreshing on routes
**Solution**: Configure server for SPA routing
- Vercel/Netlify: Handled automatically
- GitHub Pages: Works with client-side routing
- Custom server: Add try_files directive (see Nginx config above)

### Build Failures

**Problem**: Build fails during deployment
**Solutions**:
- Check Node.js version matches locally
- Verify all dependencies are in `package.json`
- Check for case-sensitive file imports
- Review build logs for specific errors

---

## Performance Tips

1. **Enable CDN** (Vercel/Netlify do this automatically)
2. **Optimize images** before deploying
3. **Enable Gzip/Brotli compression**
4. **Use HTTP/2**
5. **Implement caching headers**
6. **Minify assets** (Vite does this by default)

---

## Monitoring & Analytics

### Recommended Tools

- **Vercel Analytics**: Built-in performance monitoring
- **Google Analytics 4**: User behavior tracking
- **Plausible**: Privacy-friendly analytics
- **Lighthouse**: Performance auditing
- **Sentry**: Error tracking
- **Uptime Robot**: Uptime monitoring

---

For more help, refer to the platform-specific documentation:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Pages Docs](https://docs.github.com/en/pages)
