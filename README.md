# Pipesify CRM

> **Turn leads into lasting relationships.**

Pipesify is a high-velocity, modern SaaS CRM built for ambitious sales teams, agencies, and small businesses. It combines intuitive lead relationship management with a fluid drag-and-drop Kanban sales pipeline, automated revenue tracking, and actionable pipeline analytics.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Product Preview](#product-preview)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Configuration](#environment-configuration)
  - [Database Setup & Seeding](#database-setup--seeding)
  - [Running the Application](#running-the-application)
- [Development Credentials](#development-credentials)
- [Available Scripts](#available-scripts)
- [Future Roadmap](#future-roadmap)
- [License](#license)

---

## Overview

Traditional CRMs are often bloated, cumbersome, and slow down revenue cycles. Pipesify is engineered to deliver clarity and momentum:

- **Unified Lead Directory**: Centralize prospect details, communication history, and qualified lead statuses.
- **Dynamic Sales Pipeline**: Move high-value opportunities from initial contact to proposal and closed revenue via intuitive drag-and-drop Kanban columns.
- **Velocity Dashboard**: Monitor won contract value, open pipeline volume, and monthly revenue trends at a glance.
- **Dark & Light Visual System**: Precision-tuned UI with deep midnight navy surfaces, crisp typography, and full theme persistence.

---

## Key Features

### 1. Executive Sales Dashboard
- Real-time KPIs: **Total Leads**, **Active Deals**, **Pipeline Value**, and **Won Revenue**.
- Win rate percentage and average deal size calculations.
- Interactive monthly revenue bar chart with peak month indicators and currency hover states.
- Deal stage distribution with visual progress tracks.
- Recent leads and high-priority deals activity feeds.

### 2. Lead & Relationship Management
- Live search across contact names, emails, company names, and phone numbers.
- Filter leads by status (**Lead**, **Active**, **Customer**, **Churned**) and by company.
- Multi-column sorting (by name, company, or date added).
- Complete CRUD workflow: create, edit, update notes, and remove leads with confirmation.
- Modern tabular layout with initials avatars, status pills, and direct editing shortcuts.

### 3. Visual Kanban Pipeline
- Five structured deal stages: **Lead** → **Contacted** → **Proposal** → **Won** → **Lost**.
- Drag-and-drop deal movement powered by `@dnd-kit` with keyboard accessibility and touch pointer support.
- Real-time column metrics displaying stage deal count and aggregate dollar value.
- Deal cards displaying opportunity value, associated client contact, and company badges.

### 4. Pipeline Analytics
- Dedicated analytics engine calculating closed opportunity win rates and loss rates.
- Stage-by-stage pipeline funnel displaying deal progression and dollar volume.
- Key sales velocity indicators.

### 5. Enterprise Security & Session Management
- Signed cookie session tokens using timing-safe `HMAC-SHA256` authentication.
- Secure password hashing with standard PBKDF2/scrypt.
- Protected dashboard routes and server actions with authentication middleware.

---

## Product Preview

```
+-------------------------------------------------------------------------------+
|  Pipesify CRM                                             [Search...] [Admin] |
+------------------+------------------------------------------------------------+
|  Overview        |  Good morning, Admin                                       |
|  Leads           |  +-------------+  +-------------+  +-------------+         |
|  Pipeline        |  | Total Leads |  | Active Deals|  | Won Revenue |         |
|  Analytics       |  |     10      |  |      8      |  |   $42,500   |         |
|                  |  +-------------+  +-------------+  +-------------+         |
|  WORKSPACE       |  [ Revenue Velocity Chart (6 Months) ]                     |
|  Settings        |  [ Deal Pipeline Stages: Lead > Contacted > Proposal > Won]|
+------------------+------------------------------------------------------------+
```

*(Screenshots can be added to `docs/screenshots/`)*

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Server Actions, Turbopack) |
| **UI Library** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) with CSS Variables & Dark Theme Variant |
| **Icons** | [Lucide React](https://lucide.dev) |
| **Database** | SQLite via [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) |
| **ORM** | [Prisma 7](https://www.prisma.io) with Driver Adapter Architecture |
| **Drag & Drop** | [@dnd-kit/core](https://dndkit.com), `@dnd-kit/sortable`, `@dnd-kit/utilities` |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) |

---

## Project Architecture

```
Pipesify/
├── prisma/
│   ├── schema.prisma       # SQLite schema definition (User, Contact, Deal)
│   ├── migrations/         # Applied Prisma database migrations
│   └── seed.ts             # Initial demo data seeder
├── src/
│   ├── app/
│   │   ├── (dashboard)/    # Authenticated workspace routes
│   │   │   ├── dashboard/  # Dashboard & Revenue Chart
│   │   │   ├── contacts/   # Lead management directory & forms
│   │   │   ├── deals/      # Kanban sales pipeline board
│   │   │   ├── analytics/  # Conversion & pipeline metrics
│   │   │   └── settings/   # Workspace & theme configuration
│   │   ├── login/          # Authentication & credentials
│   │   ├── globals.css     # Design tokens & color system
│   │   └── layout.tsx      # Root HTML shell & ThemeProvider
│   ├── components/         # Reusable UI (Sidebar, Logo, ThemeToggle, etc.)
│   ├── lib/                # Database clients, auth sessions, and helpers
│   └── generated/prisma/   # Generated Prisma Client
└── public/                 # Static branding assets & SVG icons
```

---

## Getting Started

### Prerequisites

- **Node.js**: v20 or v22+
- **npm** or **bun**

### 1. Installation

Clone the repository and install dependencies:

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
SESSION_SECRET="your-32-byte-secure-random-secret"
```

To generate a secure session secret:
```bash
openssl rand -base64 32
```

### 3. Database Setup & Seeding

Run database migrations to generate the local SQLite database (`dev.db`):

```bash
npm run db:migrate
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Seed initial sample contacts, pipeline deals, and development login:

```bash
npm run db:seed
```

### 4. Running the Application

Start the local development server:

```bash
npm run dev
```
2
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Development Credentials

> **Notice:** The default credentials below are intended for local development and demonstration only. Change your credentials before deploying to production.

- **Username**: `admin`
- **Password**: `admin123`

---

## Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run db:migrate` | Runs Prisma migrations against `dev.db` |
| `npm run db:seed` | Populates sample contacts, deals, and administrator user |
| `npm run db:studio` | Opens Prisma Studio GUI to inspect SQLite tables |
| `npm run db:reset` | Resets the SQLite database and reapplies all migrations |

---

## Future Roadmap

- [ ] Multi-user workspaces with team role-based access control (RBAC).
- [ ] Email thread integration & automated timeline activity logs.
- [ ] Webhook notifications (Slack, Discord) for won deals.
- [ ] Custom pipeline stage definitions per sales team.
- [ ] CSV/Excel lead export and bulk import wizard.

---

## License

This project is open-source and released under the [MIT License](LICENSE).
