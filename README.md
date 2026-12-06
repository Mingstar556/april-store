# April — Men's Tailored House

Minimalist monochrome e-commerce experience for **April**, specializing in bespoke-inspired suits, tuxedos, business suits, Como silk ties, and Goodyear-welted loafers.

## Architecture

- **`apps/web`** — Next.js (JavaScript), Tailwind CSS, Three.js (interactive 3D spinning suit carousel), GSAP (scroll & navbar animations), Lenis (smooth scroll), plus Next.js Route Handlers as the semi-backend proxy.
- **`apps/mobile`** — React Native (Expo) iOS & Android app sharing the April White & Obsidian aesthetic and API contract.
- **`apps/api`** — Python FastAPI + SQLAlchemy main backend with MySQL 8 (`schema.sql`, `docker-compose.yml`) and automatic local SQLite fallback when MySQL is not running.

## Quick Start

### 1. Database (MySQL 8 via Docker)
```bash
docker compose up -d mysql
```

### 2. Python Main Backend
```bash
cd apps/api
.venv/bin/uvicorn main:app --reload --port 8000
```

### 3. Next.js Web Storefront
```bash
cd apps/web
npm run dev
```

### 4. React Native Mobile App (iOS / Android)
```bash
cd apps/mobile
npm install
npx expo start
```
