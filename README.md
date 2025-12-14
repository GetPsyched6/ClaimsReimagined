# ClaimsIQ - Reimagined Claims Platform

A stunning demo-only SaaS prototype showcasing "Claims-as-a-Service" for courier companies. Built with React, TypeScript, Vite, and Tailwind CSS.

![ClaimsIQ Demo](public/mock-images/logos/logo.svg)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Customer** | customer@demo.com | demo123 |
| **Shipper** | shipper@demo.com | demo123 |
| **Admin** | admin@demo.com | demo123 |

## 📱 Features

### Public Marketing Site
- **Homepage** - Hero section, features, pricing, testimonials
- **Docs** - Demo documentation and usage guide
- **Login** - Quick-access demo account chips

### Customer Portal
- View shipments and track status
- **2-click claim filing** with smart drawer
- Proactive alerts for detected issues
- Claim detail with timeline and messages
- AI damage analysis visualization

### Shipper Portal
- KPI dashboard with claims metrics
- Claims list with advanced filters
- Shipper action panel (upload docs, confirm values)
- **Insights** - Charts for claim patterns
- **Packaging Feedback** - Improvement recommendations

### Admin Portal
- **Claims Queue** - Sortable table with risk scores and SLA indicators
- **Claim Workspace** - Three-column layout with:
  - Claim spine (summary, timeline, evidence, notes)
  - Shipment truth (scan history, exceptions, delivery proof)
  - Decision support (risk assessment, policy coverage, AI analysis, playbooks)
- **Analytics** - Charts and problematic routes/warehouses
- **Evolution Engine** - Root cause to improvement tracking:
  - Hotspots by route, warehouse, shipper
  - Case-to-Cause review for tagging
  - Action tracker with impact visualization

## 🎭 Demo Magic

### Fake AI Damage Analysis
When viewing a damage claim, you'll see an "AI Damage Analysis" card that displays a randomly selected cause with a confidence percentage. Click **"Reroll"** to see different results - purely UI theater, no actual ML involved!

### Proactive Claims
Some claims are marked as "system-created" to demonstrate anomaly detection. These showcase how the platform can proactively open cases before customers even notice issues.

### Seeded Data Patterns
The mock data includes intentional patterns for the Evolution Engine:
- **Denver Hub** - Higher damage rates
- **ATL → BOS route** - More lost claims
- **AutoParts Express** - Frequent packaging-related flags

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ui/             # shadcn-style primitives
├── contexts/           # React contexts (Auth, Theme)
├── hooks/              # Custom hooks
├── layouts/            # Layout components
├── lib/                # Utilities
├── mock-data/          # All mock datasets
├── pages/
│   ├── public/         # Homepage, Docs, Login
│   ├── customer/       # Customer portal pages
│   ├── shipper/        # Shipper portal pages
│   └── admin/          # Admin portal pages
└── types/              # TypeScript types

public/
└── mock-images/
    ├── evidence/       # Damage photo placeholders
    ├── delivery-proof/ # Delivery location photos
    ├── avatars/        # User avatar SVGs
    └── logos/          # Product logo SVGs
```

## 🛠 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **React Router 6** - Routing
- **Recharts** - Charts and visualizations
- **Radix UI** - Accessible primitives
- **Lucide React** - Icons
- **date-fns** - Date formatting

## 🎨 Design System

The app uses a custom design system with:
- **Primary color**: Electric cyan (#00c5ff)
- **Accent color**: Warm coral (#ff7f5f)
- **Font**: Instrument Sans (distinctive, modern)
- **Dark mode**: Full support with toggle

## 📝 Notes

- **No backend** - Everything runs client-side
- **No real auth** - Session stored in localStorage
- **No real ML** - AI analysis is randomized
- **No API calls** - All data is mocked

This is a demonstration prototype to showcase the art of the possible for modern claims management systems.

## 📄 License

Demo only - not for production use.
