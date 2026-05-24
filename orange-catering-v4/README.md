# 🍊 Orange — Catering & Events Website

A premium, fully responsive catering website built with **React + Vite**.

## Project Structure

```
orange-catering/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css          ← Global styles & design tokens
    └── components/
        ├── Navbar.jsx / .module.css
        ├── Hero.jsx / .module.css
        ├── About.jsx / .module.css
        ├── Services.jsx / .module.css
        ├── Menu.jsx / .module.css
        ├── Gallery.jsx / .module.css
        ├── Testimonials.jsx / .module.css
        ├── Contact.jsx / .module.css
        └── Footer.jsx / .module.css
```

## Sections

- **Hero** — Full-screen with image stack, stats, and animated CTAs
- **About** — Story, values, and pillars
- **Services** — Wedding, Corporate, Private Party, Outdoor
- **Menu** — Filterable menu with categories (Starters, Mains, Desserts, Beverages)
- **Gallery** — Masonry-style photo grid
- **Testimonials** — Interactive carousel with client reviews
- **Contact** — Enquiry form + business contact info
- **Footer** — Links, social media, branding

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customisation Guide

### Branding & Content
- Update business name, phone, email in each component
- Replace placeholder images (Unsplash URLs) with real photos
- Edit menu items in `Menu.jsx`
- Update testimonials in `Testimonials.jsx`
- Update service descriptions in `Services.jsx`

### Colours
All colours are defined as CSS variables in `src/index.css`:
```css
--orange-vivid: #E85D04;  /* Primary brand colour */
--orange-light: #FFBA08;  /* Accent */
--cream: #FFFBF2;         /* Background */
--brown-dark: #1A1208;    /* Dark sections */
```

### Contact Form
The form in `Contact.jsx` is frontend-only. To make it functional, connect it to:
- **EmailJS** (simplest, no backend needed)
- **Formspree** (free tier available)
- Your own backend API

## Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the `dist/` folder to Netlify drag-and-drop
```

### GitHub Pages
```bash
npm run build
# Push the `dist/` folder to your gh-pages branch
```

---

Built with ❤️ for Orange Catering.
