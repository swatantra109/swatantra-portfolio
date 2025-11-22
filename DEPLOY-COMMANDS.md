# Quick Deployment Commands

Copy and paste these commands for GitHub Pages deployment.

## 🚀 First Time Setup

### 1. Install Node.js (if needed)
```bash
# macOS
brew install node

# Verify
node --version
npm --version
```

### 2. Install Dependencies
```bash
cd /Users/swatantra/swatantra-portfolio
npm install
```

### 3. Update Configuration

Edit these files with your GitHub username and repo name:

**vite.config.js** (line 8):
```javascript
base: '/your-repo-name/',
```

**package.json** (line 6):
```json
"homepage": "https://your-username.github.io/your-repo-name",
```

### 4. Test Build
```bash
npm run build
npm run preview
# Visit http://localhost:4173
```

### 5. Create GitHub Repository

Go to: https://github.com/new
- Name: `swatantra-portfolio`
- Public repository
- Don't initialize

### 6. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/swatantra-portfolio.git
git branch -M main
git push -u origin main
```

### 7. Deploy to GitHub Pages
```bash
npm run deploy
```

### 8. Enable GitHub Pages

Go to: `https://github.com/YOUR-USERNAME/swatantra-portfolio/settings/pages`
- Source: Branch `gh-pages`, folder `/ (root)`
- Save

### 9. Access Your Site

Wait 2-5 minutes, then visit:
```
https://YOUR-USERNAME.github.io/swatantra-portfolio/
```

## 🔄 Update Workflow

When making changes:

```bash
# Edit your files

# Test locally
npm run dev

# Commit and push
git add .
git commit -m "Update portfolio"
git push origin main

# Deploy
npm run deploy
```

## 📝 Replace These Values

Before deploying, replace:

1. `YOUR-USERNAME` → Your GitHub username
2. `swatantra-portfolio` → Your repository name (if different)
3. Update personal info in components

## ⚡ Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server (localhost:5173)
npm run build           # Build for production
npm run preview         # Preview production build

# Deployment
npm run deploy          # Deploy to GitHub Pages

# Git
git status              # Check changes
git add .               # Stage all changes
git commit -m "msg"     # Commit with message
git push origin main    # Push to GitHub

# Other
npm install             # Install dependencies
npm run lint           # Check code quality
```

## 🎯 Minimum Steps (Copy & Paste)

```bash
# 1. Install Node.js (if needed)
brew install node

# 2. Navigate and install
cd /Users/swatantra/swatantra-portfolio
npm install

# 3. Build and test
npm run build
npm run preview

# 4. Initialize git
git init
git add .
git commit -m "Initial commit"

# 5. Connect to GitHub (update YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/swatantra-portfolio.git
git branch -M main
git push -u origin main

# 6. Deploy
npm run deploy
```

Then enable GitHub Pages in repository settings!

## 🆘 Common Issues

**Blank page?**
```bash
# Check base path in vite.config.js matches repo name
# Rebuild and redeploy
npm run build
npm run deploy
```

**Assets not loading?**
```bash
# Verify base path in vite.config.js
# Should be: base: '/your-repo-name/',
```

**Can't push to GitHub?**
```bash
# Set up git config
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Try pushing again
git push origin main
```

## ✅ Deployment Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] `vite.config.js` updated with correct base path
- [ ] `package.json` updated with correct homepage
- [ ] Build succeeds (`npm run build`)
- [ ] Preview works (`npm run preview`)
- [ ] Git repository created on GitHub
- [ ] Code pushed to main branch
- [ ] Deployed (`npm run deploy`)
- [ ] GitHub Pages enabled in settings
- [ ] Site accessible at GitHub Pages URL

---

**Your site will be at:**
`https://YOUR-USERNAME.github.io/swatantra-portfolio/`

🎉 That's it! You're deployed!
