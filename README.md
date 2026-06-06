# Infinity Academy – Spoken English & IELTS Classes

A premium, high-performance educational website built for **Infinity Academy**, focused on **Spoken English Training**, **IELTS Preparation**, **Interview Skills**, and **Personality Development**.

The website is designed with a modern luxury aesthetic using a dark navy and gold color palette, glassmorphism UI elements, smooth animations, and SEO best practices to maximize lead generation and student engagement.

---

## Features

### Premium UI/UX

* Modern dark navy + gold theme
* Glassmorphism design elements
* Fully responsive mobile-first layout
* Sticky navigation bar
* Smooth scrolling experience
* Interactive hover effects

### Framer Motion Animations

* Hero section animations
* Scroll reveal effects
* Staggered card animations
* Animated counters
* FAQ accordion transitions
* Page transitions
* Floating background effects

### Lead Generation

* Free Demo Class registration form
* Contact forms with validation
* WhatsApp integration
* Newsletter subscription
* Google Maps integration

### SEO Optimized

* React Helmet Async
* Dynamic page titles
* Meta descriptions
* Open Graph tags
* Twitter Cards
* JSON-LD Structured Data
* Sitemap.xml
* Robots.txt

### Performance

* Vite-powered build system
* Route-based code splitting
* Lazy-loaded components
* Optimized assets
* Lighthouse-friendly architecture

### Legal Compliance

* Privacy Policy
* Terms & Conditions
* Disclaimer

---

# Tech Stack

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| React 19           | Frontend Framework            |
| Vite               | Fast Development & Build Tool |
| React Router       | Routing                       |
| Tailwind CSS       | Styling                       |
| Framer Motion      | Animations                    |
| React Hook Form    | Form Handling                 |
| React Helmet Async | SEO Management                |
| React Icons        | Icon Library                  |
| Google Analytics 4 | User Analytics                |

---

# Project Structure

```text
src
├── assets
│   ├── images
│   ├── logos
│   └── icons
│
├── components
│   ├── Navbar
│   ├── Hero
│   ├── Courses
│   ├── Testimonials
│   ├── Counters
│   ├── FAQ
│   ├── Footer
│   └── WhatsAppButton
│
├── hooks
│   ├── useScrollAnimation
│   ├── useCounterAnimation
│   └── usePageTitle
│
├── pages
│   ├── Home
│   ├── About
│   ├── SpokenEnglish
│   ├── IELTS
│   ├── Contact
│   ├── PrivacyPolicy
│   ├── Terms
│   └── Disclaimer
│
├── routes
│   └── AppRoutes.jsx
│
├── seo
│   ├── SEO.jsx
│   ├── StructuredData.jsx
│   └── MetaConfig.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# Pages

## Home

Landing page featuring:

* Hero Section
* Why Choose Us
* Courses
* Statistics
* Testimonials
* FAQ
* Demo Registration Form

---

## About

Includes:

* Academy Overview
* Mission
* Vision
* Core Values
* Trainer Profiles

---

## Spoken English

Covers:

* Course Curriculum
* Grammar Training
* Vocabulary Development
* Public Speaking
* Interview Skills
* Learning Outcomes

---

## IELTS

Includes:

* Academic IELTS
* General IELTS
* Listening Module
* Reading Module
* Writing Module
* Speaking Module
* Mock Tests

---

## Contact

Includes:

* Contact Form
* Academy Details
* Google Maps
* WhatsApp CTA

---

## Legal Pages

### Privacy Policy

Explains data collection and usage.

### Terms & Conditions

Website usage terms and student responsibilities.

### Disclaimer

General educational information disclaimer.

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into project directory:

```bash
cd infinity-academy
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

# Environment Variables

Create a `.env` file:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
VITE_INSTAGRAM_URL=https://instagram.com/yourpage
VITE_GOOGLE_MAPS_EMBED_URL=your_embed_url
```

---

# SEO Configuration

Update:

```javascript
academyName
academyAddress
academyPhone
academyEmail
academyWebsite
```

inside:

```text
src/seo/MetaConfig.js
```

---

# Google Analytics

Add your GA4 Measurement ID:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

The application automatically initializes Google Analytics during startup.

---

# Deployment

Supported Platforms:

* Vercel
* Netlify
* Cloudflare
* AWS

Recommended:

```bash
npm run build
```

Deploy the generated:

```text
dist/
```

folder.

---

# Business Information

**Infinity Academy – Spoken English & IELTS Classes**

Services:

* Spoken English Training
* IELTS Coaching
* Communication Skills
* Personality Development
* Interview Preparation

Target Audience:

* Students
* Job Seekers
* Working Professionals
* Study Abroad Aspirants

---

# Future Enhancements

* Student Portal
* Online Mock Tests
* Payment Gateway Integration
* Blog System
* LMS Integration
* Video Course Platform
* Online Class Scheduling
* Student Progress Dashboard

---

## License

Copyright © Infinity Academy.

All rights reserved. Unauthorized copying, modification, or distribution of this project without permission is prohibited.
