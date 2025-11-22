# Quick Start Guide

Get your portfolio up and running in minutes!

## Prerequisites Check

Before starting, ensure you have:

```bash
# Check Node.js (need v18+)
node --version

# Check npm
npm --version

# If not installed, download from: https://nodejs.org/
```

## Installation

### 1. Clone & Setup

```bash
# Navigate to project directory
cd swatantra-portfolio

# Install dependencies
npm install

# This will install:
# - React & React DOM
# - Vite
# - Tailwind CSS
# - Framer Motion
# - shadcn/ui components
# - Lucide icons
```

### 2. Start Development Server

```bash
npm run dev
```

Visit: `http://localhost:5173`

## Customization Checklist

### Essential Updates

- [ ] **Hero Section** (`src/components/Hero.jsx`)
  - Update name and title
  - Modify description
  - Update resume link

- [ ] **About Section** (`src/components/About.jsx`)
  - Write your bio
  - Update skills list
  - Adjust competencies

- [ ] **Projects Section** (`src/components/Projects.jsx`)
  - Replace sample projects with your own
  - Update descriptions and tech stacks
  - Add real GitHub/demo links

- [ ] **Experience Section** (`src/components/Experience.jsx`)
  - Add your work history
  - Update roles and responsibilities
  - Modify timeline

- [ ] **Contact Section** (`src/components/Contact.jsx`)
  - Update social media links
  - Configure form endpoint (Formspree)
  - Update location and availability

- [ ] **Meta Tags** (`index.html`)
  - Update title and description
  - Add your social media handles
  - Update keywords

### Optional Updates

- [ ] Change color scheme in `tailwind.config.js`
- [ ] Add your profile picture
- [ ] Update favicon and icons
- [ ] Add Google Analytics ID
- [ ] Customize fonts

## Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

Output will be in the `dist/` folder.

## Deploy to Vercel (Fastest)

### Option 1: Via GitHub

```bash
# 1. Create GitHub repo and push
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main

# 2. Visit vercel.com
# 3. Click "Import Project"
# 4. Select your repo
# 5. Click "Deploy"
```

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Deployment
vercel               # Deploy to Vercel
netlify deploy       # Deploy to Netlify
npm run deploy       # Deploy to GitHub Pages (after setup)
```

## File Structure Overview

```
swatantra-portfolio/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── Hero.jsx         # Landing section
│   │   ├── About.jsx        # About & skills
│   │   ├── Projects.jsx     # Portfolio projects
│   │   ├── Experience.jsx   # Work timeline
│   │   ├── Contact.jsx      # Contact form
│   │   ├── Navigation.jsx   # Header nav
│   │   └── Footer.jsx       # Footer
│   ├── lib/
│   │   └── utils.js         # Helper functions
│   ├── App.jsx              # Main app
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
└── package.json             # Dependencies
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

### Dependencies Not Installing

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Dark Mode Not Working

- Check localStorage in browser DevTools
- Clear site data and refresh
- Ensure JavaScript is enabled

### Build Errors

```bash
# Check Node version
node --version  # Should be 18+

# Clean build
rm -rf dist
npm run build
```

## Next Steps

1. ✅ Customize content
2. ✅ Test responsiveness (mobile, tablet, desktop)
3. ✅ Test dark/light mode
4. ✅ Update contact form endpoint
5. ✅ Deploy to hosting platform
6. ✅ Configure custom domain
7. ✅ Set up analytics
8. ✅ Submit to search engines

## Need Help?

- 📖 Read the full [README.md](./README.md)
- 🚀 Check [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deploy guides
- 🔍 Review [SEO.md](./SEO.md) for optimization tips
- 🐛 Report issues on GitHub

## Resources

- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vite Docs](https://vitejs.dev)
- [shadcn/ui Docs](https://ui.shadcn.com)

---

Happy building! 🚀
