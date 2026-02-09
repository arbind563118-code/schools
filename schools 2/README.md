# 🎓 Greenfield International School Website

A modern, responsive, and admission-focused school website built with pure HTML5, CSS3, and vanilla JavaScript. Designed to be fast-loading, professional, parent-friendly, and optimized for mobile devices.

---

## ✅ Completed Features

### 🏠 Home Page
- **Hero Section** – Full-screen background with overlay gradient, headline *"Shaping Future with Quality Education"*, animated admission badge, and dual CTA buttons (Apply for Admission + WhatsApp Enquiry)
- **Floating Particles** – Subtle animated particles in the hero for visual depth
- **Scroll Indicator** – Animated mouse scroll icon guiding users downward

### 📊 Stats Section
- **Animated Counters** – Numbers animate on scroll: 2500+ Students, 120+ Teachers, 25 Years, 98% Board Results
- **Intersection Observer** – Counters only trigger when section comes into viewport

### 📖 About Section
- **School Introduction** – Two-column layout with campus image and descriptive text
- **Feature Badges** – CBSE Affiliated, Smart Classrooms, 10-Acre Campus, Safe Transport
- **Vision, Mission & Values** – Three beautifully styled cards with icon animations
- **Principal's Message** – Quote-style section with principal photo and credentials

### 🏫 Academics & Facilities
- **8 Facility Cards** – Smart Classrooms, Science Labs, Library, Computer Lab, Sports Complex, Arts & Music, Safe Transport, Safety & Security
- **Icon Flip Animation** – Icons flip on hover with gradient background transformation

### 📝 Admissions Section
- **Step-by-Step Process** – Visual 4-step flow: Online Enquiry → Campus Visit → Assessment → Enrolment
- **Enquiry Form** – Full form with fields for Parent Name, Student Name, Email, Phone, Class (Pre-Nursery to Class 12), Current School, and Message
- **Client-Side Validation** – Real-time validation with error messages on blur and submit
- **Success State** – Animated confirmation message after submission

### 🖼️ Gallery Section
- **12 Real Images** – Campus, classroom, labs, sports, events categories
- **Category Filters** – All, Campus, Classroom, Sports, Events, Labs filter buttons
- **Lightbox Viewer** – Full-screen image viewer with prev/next navigation and keyboard support (Escape, Arrow keys)

### 💬 Testimonials
- **3 Parent Testimonials** – Auto-sliding carousel with 5-star ratings
- **Controls** – Previous/Next buttons, dot indicators, touch swipe support on mobile
- **Auto-play** – Rotates every 5 seconds

### 📞 Contact Section
- **Contact Cards** – Address, Phone, Email, Office Hours
- **Quick Action Buttons** – Call Now and WhatsApp buttons
- **Google Maps Embed** – Embedded interactive map showing school location

### 🚀 CTA Banner
- **Call-to-Action** – Gradient banner encouraging admission applications

### 🔧 Global Features
- **Sticky Header** – Transparent header that turns white on scroll with blur backdrop
- **Smooth Scrolling** – Smooth navigation between sections
- **Active Nav Highlighting** – Current section is highlighted in navigation
- **Mobile-First Responsive** – Fully responsive for all screen sizes
- **WhatsApp Floating Button** – Fixed floating WhatsApp button with tooltip and pulse animation
- **Back to Top** – Appears after scrolling 500px
- **Preloader** – Animated loading screen on initial page load
- **SEO Meta Tags** – Description, keywords, Open Graph tags
- **Accessibility** – ARIA labels, semantic HTML, alt text for images
- **Reduced Motion** – Respects `prefers-reduced-motion` user preference
- **Scroll Animations** – Fade-up, fade-left, fade-right animations triggered by Intersection Observer

---

## 📁 Project Structure

```
/
├── index.html          # Main single-page website (all sections)
├── css/
│   └── style.css       # Complete stylesheet (18 sections, responsive)
├── js/
│   └── main.js         # All interactivity (12 modules)
└── README.md           # This documentation
```

---

## 🌐 Entry URIs

| Path | Description |
|------|-------------|
| `/` or `/index.html` | Full website (single-page) |
| `/#home` | Hero / Home section |
| `/#about` | About Us section |
| `/#academics` | Academics & Facilities section |
| `/#admissions` | Admissions section with enquiry form |
| `/#gallery` | Photo gallery with filters |
| `/#contact` | Contact info and Google Maps |

---

## 🎨 Design System

| Element | Value |
|---------|-------|
| **Primary Color** | `#1a56db` (Blue) |
| **Secondary Color** | `#059669` (Green) |
| **Heading Font** | Playfair Display (Google Fonts) |
| **Body Font** | Inter (Google Fonts) |
| **Icons** | Font Awesome 6.4 |
| **Border Radius** | 8px–24px (rounded cards) |
| **Shadows** | Soft elevation shadows |

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|-----------|--------|
| `> 1024px` | Desktop |
| `768px – 1024px` | Tablets / Small Laptops |
| `480px – 768px` | Tablets (Portrait) |
| `< 480px` | Mobile Phones |

---

## 🔌 External Dependencies (CDN)

- **Google Fonts** – Inter & Playfair Display
- **Font Awesome 6.4** – Icon library
- **Pexels** – Free stock images

---

## 🚧 Features Not Yet Implemented

- **Backend form submission** – Currently form shows success state client-side only; no server-side processing
- **CMS integration** – No admin panel for content management
- **Blog / News section** – Could be added for school updates
- **Events calendar** – Dynamic events with dates
- **Fee structure page** – Detailed fee breakdown
- **Faculty page** – Teacher profiles with photos
- **Student portal / login** – Would require backend authentication
- **Multi-language support** – Currently English only
- **Newsletter subscription** – Email list integration

---

## 🚀 Recommended Next Steps

1. **Connect the form to a backend API** – Hook up the admission enquiry form to the RESTful Table API or an email service
2. **Add a News/Blog section** – Keep parents updated with school announcements
3. **Add an Events Calendar** – Show upcoming school events and dates
4. **Create dedicated inner pages** – Separate pages for Fee Structure, Faculty, and individual academic programs
5. **Add a student/parent testimonial video section** – Video testimonials build trust
6. **Integrate analytics** – Add Google Analytics for visitor tracking
7. **Add cookie consent banner** – For GDPR/privacy compliance
8. **Performance optimization** – Serve images via CDN, add service worker for offline support

---

## 🖥️ Hosting

This is a fully static website. It can be hosted on:
- Any shared hosting (GoDaddy, Hostinger, etc.)
- Netlify / Vercel / GitHub Pages
- AWS S3 + CloudFront
- Any web server (Apache, Nginx)

Simply upload the files and you're live! No build step required.

---

*Built with ❤️ for Greenfield International School*
