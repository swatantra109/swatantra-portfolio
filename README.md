# Swatantra - Technical Lead Flutter Portfolio

A modern, elegant, and fully responsive personal portfolio website built with React, Tailwind CSS, and Framer Motion. This portfolio showcases Flutter expertise, projects, professional experience, and provides an interactive contact form.

## 🚀 Features

- **Modern Design**: Clean and elegant UI with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent preference
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Animated Sections**: Smooth page transitions using Framer Motion
- **Interactive Components**: Hover effects, scroll animations, and micro-interactions
- **Contact Form**: Functional form with client-side validation
- **Timeline Layout**: Professional experience displayed in a visual timeline
- **Project Showcase**: Grid layout with project cards featuring tech stacks
- **SEO Optimized**: Meta tags and semantic HTML for better search rankings
- **Performance Optimized**: Fast loading with optimized assets
- **Accessible**: WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable component library
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon set

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd swatantra-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:5173` in your browser

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
swatantra-portfolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   ├── Navigation.jsx
│   │   └── Footer.jsx
│   ├── lib/
│   │   └── utils.js    # Utility functions
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Personal Information

Update your personal details in the following files:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Name and role
   - Description
   - Resume link

2. **About Section** (`src/components/About.jsx`):
   - Bio/introduction
   - Skills and competencies

3. **Projects Section** (`src/components/Projects.jsx`):
   - Project details, descriptions, tech stacks
   - GitHub and demo links

4. **Experience Section** (`src/components/Experience.jsx`):
   - Work history
   - Roles, responsibilities, and achievements

5. **Contact Section** (`src/components/Contact.jsx`):
   - Social media links
   - Form submission endpoint
   - Location and availability

### Contact Form Integration

The contact form is configured to work with [Formspree](https://formspree.io/). To set it up:

1. Create a free account at [formspree.io](https://formspree.io/)
2. Create a new form and get your form ID
3. Update the form action in `src/components/Contact.jsx`:
   ```javascript
   const response = await fetch('https://formspree.io/f/YOUR-FORM-ID', {
     method: 'POST',
     headers: {
       'Content-Type': 'application/json',
     },
     body: JSON.stringify(formData),
   })
   ```

Alternative form services:
- **EmailJS**: [emailjs.com](https://www.emailjs.com/)
- **Netlify Forms**: Built-in with Netlify deployment
- **Custom Backend**: Build your own API endpoint

### Theme Customization

Modify colors and styles in `tailwind.config.js` and `src/index.css`:

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: 'hsl(var(--primary))',
      // Add your custom colors
    },
  },
}
```

## 🚀 Deployment

### Deploy to GitHub Pages (Configured & Ready!)

**Your project is pre-configured for GitHub Pages!** 

Quick deployment:
```bash
npm install
npm run deploy
```

📖 **Full guide:** See [GITHUB-PAGES-SETUP.md](./GITHUB-PAGES-SETUP.md) for step-by-step instructions.

📋 **Quick reference:** See [DEPLOY-COMMANDS.md](./DEPLOY-COMMANDS.md) for copy-paste commands.

Your site will be live at: `https://YOUR-USERNAME.github.io/swatantra-portfolio/`

### Deploy to Vercel (Alternative)

1. **Install Vercel CLI** (optional)
   ```bash
   npm i -g vercel
   ```

2. **Deploy via GitHub** (Easiest):
   - Push your code to GitHub
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Deploy via CLI**:
   ```bash
   vercel
   ```

4. **Custom Domain**:
   - Go to your project settings on Vercel
   - Navigate to "Domains"
   - Add your custom domain

### Deploy to Netlify

1. **Via Git**:
   - Push code to GitHub/GitLab/Bitbucket
   - Visit [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

2. **Via CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

### Deploy to GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update vite.config.js**:
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   })
   ```

3. **Add deploy script** to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

## 🔍 SEO Optimization

### Current SEO Features

✅ Semantic HTML structure  
✅ Meta tags in `index.html`  
✅ Open Graph tags for social sharing  
✅ Descriptive alt texts for images  
✅ Proper heading hierarchy (H1, H2, H3)  
✅ Fast loading times with Vite  
✅ Mobile-responsive design  

### Additional SEO Improvements

1. **Add a sitemap**:
   ```bash
   npm install --save-dev vite-plugin-sitemap
   ```

2. **Add robots.txt** in `public/`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://yoursite.com/sitemap.xml
   ```

3. **Add structured data** (JSON-LD) in `index.html`:
   ```html
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@type": "Person",
     "name": "Swatantra",
     "jobTitle": "Technical Lead Flutter",
     "url": "https://yoursite.com",
     "sameAs": [
       "https://linkedin.com/in/swatantra",
       "https://github.com/swatantra"
     ]
   }
   </script>
   ```

4. **Optimize images**:
   - Use WebP format for better compression
   - Add lazy loading: `loading="lazy"`
   - Use appropriate image sizes

5. **Add analytics**:
   - Google Analytics
   - Plausible (privacy-friendly)
   - Vercel Analytics

## ⚡ Performance Optimization

### Current Optimizations

- Vite's fast HMR and optimized builds
- Lazy loading of images
- Code splitting
- Minimal dependencies
- Optimized CSS with Tailwind

### Additional Improvements

1. **Image Optimization**:
   ```bash
   npm install --save-dev vite-plugin-imagemin
   ```

2. **Bundle Analysis**:
   ```bash
   npm install --save-dev rollup-plugin-visualizer
   ```

3. **Compression**:
   - Enable Gzip/Brotli on your hosting platform
   - Vercel and Netlify enable this by default

4. **PWA Support** (optional):
   ```bash
   npm install --save-dev vite-plugin-pwa
   ```

## 🎯 Accessibility

Current accessibility features:
- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Color contrast ratios meet WCAG AA standards
- Screen reader friendly

## 🐛 Troubleshooting

### Common Issues

**Issue**: White screen on deployment
- **Solution**: Check browser console for errors, ensure base path is correct in vite.config.js

**Issue**: Dark mode not persisting
- **Solution**: Check localStorage is enabled in browser

**Issue**: Form submissions not working
- **Solution**: Update form endpoint with your actual Formspree ID

**Issue**: Icons not displaying
- **Solution**: Ensure lucide-react is installed: `npm install lucide-react`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👨‍💻 Author

**Swatantra**
- Role: Technical Lead Flutter
- LinkedIn: [linkedin.com/in/swatantra](https://linkedin.com/in/swatantra)
- GitHub: [@swatantra](https://github.com/swatantra)

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the component library
- [Tailwind CSS](https://tailwindcss.com/) for the styling system
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) for the icon set
- [Vite](https://vitejs.dev/) for the blazing-fast build tool

---

⭐ Star this repo if you find it helpful!
