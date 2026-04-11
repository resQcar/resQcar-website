# resQcar — Marketing Page

The official marketing and landing page for the resQcar mobile application.

---

## Overview

This is a single-page marketing site that introduces resQcar, explains the key features, showcases the team, and provides contact information. It is built with React, TypeScript, Vite, and Tailwind CSS.

---

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React (icons)
- Sonner (toast notifications)

---

## Project Structure

```
Marketing page/
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── assets/          # Images and team photos
│   ├── components/      # Page sections and UI components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Features.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Partners.tsx
│   │   ├── TowTruckSection.tsx
│   │   ├── AppPreview.tsx
│   │   ├── FAQ.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Team.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── BackToTop.tsx
│   │   └── ui/          # shadcn/ui base components
│   ├── pages/
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── hooks/
│   ├── lib/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.ts
├── vite.config.ts
└── package.json
```

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

---

## Sections

| Section | Description |
|---|---|
| Hero | Main banner with headline, stats, and CTA buttons |
| How It Works | Four-step breakdown of the service flow |
| Features | Core app capabilities displayed as feature cards |
| Why Choose Us | Key benefits with supporting visuals |
| Partners | Verified partner garages and service providers |
| Tow Truck and Emergency | Tow truck booking and coming-soon services |
| App Preview | Phone mockups showing the mobile app screens |
| FAQ | Accordion-style frequently asked questions |
| Testimonials | Customer reviews with carousel navigation |
| Team | Team member profiles with LinkedIn and GitHub links |
| Contact | Contact form and contact details |
| Footer | Navigation, social links, and legal links |

---

## Contact

Email: resqcar.lk@gmail.com  
Phone: +94 72 328 8504  
Location: IIT, Colombo, Sri Lanka
