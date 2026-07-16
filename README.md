# Upskill With Me

Marketing website for **Upskill With Me**, Avina Manuel's soft skills training practice — built with Next.js, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

## Overview

A fast, SEO-optimized, fully responsive site showcasing Avina Manuel's soft skills workshops and coaching programs — confidence, communication, leadership, and workplace readiness — for students, professionals, and organizations.

## Features

- **Home, About, Services, Gallery, and Contact pages** built on the Next.js App Router
- **Contact & newsletter forms** that submit to a Google Sheets–backed API (`/api/contact`, `/api/subscribe`)
- **SEO-ready**: dynamic sitemap, robots.txt, Open Graph image generation, and JSON-LD structured data
- **Testimonials, service cards, and photo gallery** driven by typed content files under `data/`
- **Optional Google Tag Manager** integration (safe to deploy without it — no tracking loads until configured)
- **Smooth scroll reveals** and polished micro-interactions via Framer Motion
- Accessible, component-driven UI built with shadcn/ui conventions on top of Radix primitives

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui, Radix (`@base-ui/react`) |
| Forms | React Hook Form + Zod |
| Animation | Framer Motion |
| Backend | Google Apps Script Web App (Google Sheets as a lightweight datastore) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm

### Installation

```bash
git clone https://github.com/Sarika-Chikali/<repo-name>.git
cd <repo-name>
npm install
```

### Environment variables

Copy the example file and fill in any values you need:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_GTM_ID` | No | Google Tag Manager container ID. Leave unset to deploy without analytics. |
| `GOOGLE_SHEETS_WEBHOOK_URL` | No | Google Apps Script Web App URL that logs contact/newsletter submissions to a Google Sheet. Without it, submissions are just logged server-side. |

### Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/               Routes (home, about, services, gallery, contact) and API handlers
components/        UI components, organized by page section and shared primitives
data/              Typed content: services, testimonials, gallery, FAQ, navigation
lib/               Utilities — Google Sheets client, validation schemas, SEO helpers
public/            Static assets (images, logos, favicons)
constants/         Site-wide configuration (brand info, social links)
```

## Deployment

The project deploys cleanly to [Vercel](https://vercel.com/new) (recommended) or any Node.js host that can run:

```bash
npm install
npm run build
npm start
```

Remember to configure the environment variables above on your hosting platform — `.env.local` is not committed to the repository.

## License

All rights reserved. This codebase is proprietary to Upskill With Me / Avina Manuel.
