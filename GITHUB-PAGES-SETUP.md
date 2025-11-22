# GitHub Pages Deployment Guide

Complete step-by-step guide to deploy your portfolio to GitHub Pages.

## 📋 Prerequisites

1. **Node.js installed** (v18 or higher)
   - Download from: https://nodejs.org/
   - Or install with Homebrew (macOS): `brew install node`
   
2. **Git installed**
   - Check: `git --version`
   - Download from: https://git-scm.com/

3. **GitHub account**
   - Sign up at: https://github.com

## 🚀 Deployment Steps

### Step 1: Install Node.js (if not installed)

#### macOS:
```bash
# Using Homebrew
brew install node

# Verify installation
node --version
npm --version
```

#### Windows:
- Download installer from https://nodejs.org/
- Run installer and follow prompts
- Restart terminal and verify: `node --version`

#### Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Verify
node --version
```

### Step 2: Install Dependencies

```bash
cd /Users/swatantra/swatantra-portfolio
npm install
```

This will install all required packages including `gh-pages`.

### Step 3: Update Repository Name

**Important:** Update the base path in `vite.config.js` to match your GitHub repository name.

Currently set to: `/swatantra-portfolio/`

If your repository name is different, update line 8 in `vite.config.js`:
```javascript
base: '/your-repo-name/',
```

Also update `package.json` line 6:
```json
"homepage": "https://your-username.github.io/your-repo-name",
```

### Step 4: Test Build Locally

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

Visit `http://localhost:4173` to verify everything works.

### Step 5: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `swatantra-portfolio` (or your preferred name)
3. Keep it **Public** (required for free GitHub Pages)
4. **Don't** initialize with README (we already have files)
5. Click "Create repository"

### Step 6: Initialize Git and Push to GitHub

```bash
cd /Users/swatantra/swatantra-portfolio

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Portfolio website"

# Add remote (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/swatantra-portfolio.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 7: Deploy to GitHub Pages

```bash
# Deploy using gh-pages
npm run deploy
```

This command will:
1. Build your project (`npm run build`)
2. Create a `gh-pages` branch
3. Push the `dist/` folder to that branch
4. Deploy to GitHub Pages

### Step 8: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section (left sidebar)
4. Under "Source":
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**

### Step 9: Wait and Access

- Wait 2-5 minutes for deployment
- Your site will be live at: `https://YOUR-USERNAME.github.io/swatantra-portfolio/`

## 🔄 Making Updates

Whenever you make changes:

```bash
# 1. Make your changes to the code

# 2. Test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "Description of changes"
git push origin main

# 4. Deploy updates
npm run deploy
```

## 🌐 Custom Domain Setup (Optional)

### Step 1: Purchase Domain

Buy a domain from:
- Namecheap: https://namecheap.com
- GoDaddy: https://godaddy.com
- Google Domains: https://domains.google

### Step 2: Configure DNS

Add these DNS records in your domain registrar:

**For apex domain (example.com):**
```
Type: A
Host: @
Value: 185.199.108.153

Type: A
Host: @
Value: 185.199.109.153

Type: A
Host: @
Value: 185.199.110.153

Type: A
Host: @
Value: 185.199.111.153
```

**For www subdomain:**
```
Type: CNAME
Host: www
Value: YOUR-USERNAME.github.io
```

### Step 3: Add CNAME File

Create `public/CNAME` file with your domain:
```
yourdomain.com
```

### Step 4: Configure in GitHub

1. Go to repository Settings → Pages
2. Under "Custom domain", enter: `yourdomain.com`
3. Click Save
4. Enable "Enforce HTTPS" (after DNS propagates)

### Step 5: Update vite.config.js

```javascript
base: '/', // Change from '/swatantra-portfolio/'
```

Redeploy: `npm run deploy`

## 🐛 Troubleshooting

### Issue: "npm: command not found"

**Solution:** Install Node.js first
```bash
brew install node  # macOS
```

### Issue: Blank page after deployment

**Problem:** Base path mismatch

**Solution:** Verify `vite.config.js` has correct base path:
```javascript
base: '/your-exact-repo-name/',
```

### Issue: "gh-pages: command not found"

**Solution:** Install dependencies
```bash
npm install
```

### Issue: Assets not loading (404 errors)

**Problem:** Incorrect base path

**Solution:** 
1. Check `base` in `vite.config.js` matches repo name
2. Rebuild and redeploy:
   ```bash
   npm run build
   npm run deploy
   ```

### Issue: Deploy fails with permission error

**Solution:** Authenticate with GitHub
```bash
# Set up GitHub credentials
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

# Use personal access token
# Generate at: https://github.com/settings/tokens
```

### Issue: Page not updating after deploy

**Solutions:**
1. Clear browser cache (Cmd+Shift+R / Ctrl+Shift+R)
2. Wait a few minutes for GitHub to propagate
3. Check if deploy succeeded: `git log origin/gh-pages`

### Issue: 404 Page Not Found

**Possible causes:**
1. GitHub Pages not enabled in Settings
2. Wrong branch selected (should be `gh-pages`)
3. Repository is private (must be public for free tier)
4. Waiting for initial deployment to complete

## 📊 Verification Checklist

After deployment, verify:

- [ ] Site loads at `https://YOUR-USERNAME.github.io/swatantra-portfolio/`
- [ ] All navigation links work
- [ ] Images and assets load correctly
- [ ] Dark/light mode toggle works
- [ ] Contact form validates correctly
- [ ] All external links work
- [ ] Responsive on mobile (test on real device)
- [ ] No console errors in browser DevTools

## 🔒 Security Notes

1. Never commit `.env` files with secrets
2. Use environment variables for API keys
3. GitHub Pages sites are always public
4. HTTPS is enabled by default

## 📈 Performance Tips

1. **Enable Caching**
   - GitHub Pages automatically caches static assets

2. **Optimize Images**
   - Use WebP format
   - Compress before uploading
   - Lazy load images

3. **Minimize Bundle Size**
   - Check with: `npm run build`
   - Bundle should be < 500KB

## 🎯 GitHub Actions (Optional - Automatic Deployment)

For automatic deployment on every push:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm install
      
    - name: Build
      run: npm run build
      
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

Then simply push to main:
```bash
git push origin main
# Auto-deploys to GitHub Pages!
```

## 📚 Additional Resources

- **GitHub Pages Docs**: https://docs.github.com/en/pages
- **Vite Deployment Guide**: https://vitejs.dev/guide/static-deploy.html
- **Custom Domain Guide**: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## 🎉 Success!

Once deployed, share your portfolio:

```
🎉 My portfolio is live!
🔗 https://YOUR-USERNAME.github.io/swatantra-portfolio/

Built with React, Tailwind CSS, and Framer Motion
```

---

**Need help?** Check the troubleshooting section or create an issue in the repository.

Good luck! 🚀
