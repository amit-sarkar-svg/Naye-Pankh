# NayePankh Foundation — Multi-Page Website

> **Internship Selection Assignment** — NayePankh Foundation (NGO, UP Govt. Registered)

A production-ready, multi-page responsive website for **NayePankh Foundation**, a UP Government–registered NGO (80G & 12A) that provides education, resources, and mentorship to underprivileged children.

**Author:** Proto (Amit Sarkar) — B.Tech CSE-D, RGIPT '28  
**Date:** June 2026

---

## 🔗 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero with animated headline, stats, explore cards |
| `/about` | About Us | Mission, story, core values, photo collage, impact stats |
| `/programs` | Programs | 6 initiative cards, how-we-work process |
| `/certificates` | Certificates | Society Registration, 12A, 80G with lightbox |
| `/media` | Media | Newspaper clippings, press & media kit |
| `/volunteer` | Volunteer | Why volunteer, roles grid, CTA section |
| `/donate` | Donate | QR code, bank details, Razorpay hook, 80G note |
| `/contact` | Contact | Contact form, info cards |

## 🛠️ Tech Stack

- **React 18** — Functional components & hooks
- **Vite 5** — Fast HMR dev server
- **Tailwind CSS 4** — Utility-first styling with CSS custom properties
- **Framer Motion** — Declarative scroll-triggered animations
- **React Router v7** — Client-side multi-page routing
- **Lucide React** — Icon library

## ✨ Key Features

- 🌗 **Dark Mode** — CSS custom properties + localStorage + system preference detection
- 📱 **Fully Responsive** — Mobile-first design (480/768/1024/1280px breakpoints)
- 🎬 **Scroll Animations** — Word-by-word hero stagger, count-up stats, fade-in cards
- 🔒 **Trust Elements** — UP Govt. badge, 80G/12A certificates, tax deduction notes
- ♿ **Accessible** — `prefers-reduced-motion`, 44px touch targets, semantic HTML5, aria labels
- 🔍 **SEO Optimized** — Meta tags, OG data, proper heading hierarchy

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── main.jsx              # Entry — BrowserRouter
├── App.jsx               # Routes (8 pages in shared Layout)
├── index.css             # Design system & dark mode tokens
├── hooks/                # useTheme, useCountUp
├── components/           # Navbar, Hero, About, Certificates, etc.
│   └── ui/               # CountUp, Lightbox, ScrollArrow, SectionWrapper
├── pages/                # HomePage, AboutPage, ProgramsPage, etc.
└── assets/images/        # Generated placeholder images
```

## 🎨 Design System

| Token | Light | Dark |
|-------|-------|------|
| Primary BG | `#FFFFFF` | `#0D0D0D` |
| Secondary BG | `#F7F7F7` | `#1A1A1A` |
| Text | `#111111` | `#F0F0F0` |
| Accent | `#E87722` | `#F5A623` |
| Card BG | `#FFFFFF` | `#1E1E1E` |

**Fonts:** Inter (Latin), Plus Jakarta Sans (headings), Noto Sans Devanagari (Hindi)

---

## 📄 License

© 2021–2026 NayePankh Foundation. All rights reserved.
