# GrowMax – Computational Drug Discovery Website

A modern, professional, fully responsive multi-page website for **GrowMax**, specializing in computational drug discovery services including Molecular Docking, MD Simulation, MM-GBSA, PCA Analysis, and Free Energy Landscape (FEL) characterization.

## 🔬 Tech Stack
- **React 18** with **Vite**
- **React Router v6** for client-side routing with route-based code splitting
- **Tailwind CSS** with a custom biotech design token system
- **Swiper.js** with Autoplay, Navigation, Pagination, and A11y modules for testimonial carousels
- **react-hook-form** with **Zod** schema validation for contact enquiry forms
- **Lucide React** for icons
- **Framer Motion** for smooth scroll reveals and interactive animations
- **react-helmet-async** for SEO-optimized per-page titles and meta tags

---

## 🎨 Design System
- **Navy (`#0B2A5B`)**: Primary brand dark, headings, hero and footer backgrounds
- **Brand Blue (`#1F6FEB`)**: Primary action color, buttons, highlights, active nav indicators
- **Soft Blue (`#EAF1FB`)**: Subtle secondary background and accent surfaces
- **Ink (`#1B2A41`)**: High-contrast body text
- **Muted (`#5B6B82`)**: Secondary body copy and metadata
- **Star Gold (`#F5B301`)**: Review ratings and quality badges
- **Typography**: Poppins & Inter via Google Fonts

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### 2. Installation
```bash
# Navigate to the project directory
cd growmax

# Install all dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 📁 Routes & Structure
- `/` — **Home**: Hero with animated molecular graphics, services preview, testimonial carousel, pricing preview, CTA banner
- `/services` — **Services**: In-depth alternating service breakdowns, deliverables, turnaround times, and 4-step process timeline
- `/testimonials` — **Reviews / Testimonials**: Interactive Swiper carousel with 6 client reviews
- `/pricing` — **Pricing**: 3 tiers (Basic, Standard, Premium), comprehensive feature comparison table, and interactive FAQ accordion
- `/contact` — **Contact**: Contact information card, enquiry form with Zod validation, URL search param auto-selection (`?plan=`), and map placeholder
- `*` — **404 Not Found**: Branded fallback page with return to home navigation

