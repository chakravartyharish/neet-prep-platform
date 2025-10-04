# NEET Prep AI Platform

> **Comprehensive NEET preparation platform with 50,000+ historical questions, AI-powered personalized learning, and multimodal tutoring**

[![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat&logo=vercel)](https://vercel.com)
[![Supabase](https://img.shields.io/badge/database-Supabase-3ECF8E?style=flat&logo=supabase)](https://supabase.com)
[![Next.js](https://img.shields.io/badge/built%20with-Next.js%2014-000000?style=flat&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/typed%20with-TypeScript-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org)

## 🎯 Project Overview

NEET Prep AI Platform is India's most comprehensive and intelligent NEET preparation platform, combining 30+ years of historical question data (1988-2025) with cutting-edge AI to deliver personalized learning experiences at affordable prices (₹199-399/month).

### Key Features

- ✅ **50,000+ NEET Questions** (1988-2025) across Physics, Chemistry, Biology
- ✅ **AI-Powered Explanations** using GPT-4o
- ✅ **Voice AI Tutor** with multimodal interactions
- ✅ **AR Question Scanner** for instant solutions
- ✅ **Personalized Learning Paths** based on performance
- ✅ **Mock Tests & Analytics** with detailed insights
- ✅ **Social Learning** with study groups and discussions
- ✅ **Mobile-First PWA** for offline access

## 🏗️ Architecture

This is a **Turborepo** monorepo with the following structure:

```
neet-prep-platform/
├── apps/
│   ├── web/                  # Main Next.js 14 web app
│   ├── admin/                # Admin dashboard
│   └── docs/                 # Documentation site
├── packages/
│   ├── ui/                   # Shared UI components (shadcn/ui)
│   ├── database/             # Supabase client & types
│   ├── ai/                   # AI services & prompts
│   ├── auth/                 # Authentication logic
│   ├── analytics/            # Tracking & metrics
│   ├── config/               # Shared config
│   ├── utils/                # Utilities
│   └── types/                # Shared TypeScript types
└── supabase/
    ├── migrations/           # Database migrations
    └── seeds/                # Seed data scripts
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **pnpm** 8+
- **Git** for version control
- **Supabase** account (free tier)
- **Vercel** account (free tier)
- **OpenAI API** key with GPT-4o access

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/neet-prep-platform.git
   cd neet-prep-platform
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

4. **Initialize Supabase**
   ```bash
   npx supabase init
   npx supabase start
   ```

5. **Run migrations**
   ```bash
   pnpm db:push
   ```

6. **Seed the database** (optional)
   ```bash
   pnpm db:seed
   ```

7. **Start development server**
   ```bash
   pnpm dev
   ```

8. **Open the app**
   - Web app: http://localhost:3000
   - Admin: http://localhost:3001
   - Docs: http://localhost:3002

## 📦 Available Scripts

```bash
pnpm dev          # Start all apps in development mode
pnpm build        # Build all apps for production
pnpm lint         # Lint all packages
pnpm test         # Run all tests
pnpm test:e2e     # Run E2E tests
pnpm typecheck    # Type check all packages
pnpm format       # Format code with Prettier
pnpm clean        # Clean all build artifacts

# Database scripts
pnpm db:push      # Push schema changes to Supabase
pnpm db:reset     # Reset local database
pnpm db:migrate   # Run migrations
pnpm db:seed      # Seed database with questions
```

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router, RSC)
- **Language:** TypeScript 5.3+
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **State:** Zustand + TanStack Query v5
- **Forms:** React Hook Form + Zod

### Backend
- **API:** Next.js 14 API Routes + Edge Functions
- **Database:** Supabase (PostgreSQL 15)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage + Vercel Blob
- **Caching:** Vercel KV (Redis)

### AI & ML
- **LLM:** OpenAI GPT-4o-2024-11-20
- **Voice STT:** OpenAI Whisper-v3
- **Vision/OCR:** GPT-4o Vision
- **Embeddings:** text-embedding-3-large
- **Vector DB:** Supabase pgvector

### DevOps
- **Deployment:** Vercel (Edge Network)
- **CI/CD:** GitHub Actions
- **Monitoring:** Sentry + Vercel Analytics
- **Testing:** Jest + Playwright

## 📚 Documentation

- [Master Development Plan](./00_MASTER_DEVELOPMENT_PLAN.md)
- [Setup Guide](./docs/SETUP.md) *(coming soon)*
- [API Documentation](./docs/api/README.md) *(coming soon)*
- [Database Schema](./docs/database/SCHEMA.md) *(coming soon)*
- [Contributing Guide](./CONTRIBUTING.md) *(coming soon)*

## 🎯 Development Phases

- [x] **Phase 0:** Foundation & Setup (Weeks 1-2) - *In Progress*
- [ ] **Phase 1:** Frontend Development (Weeks 3-6)
- [ ] **Phase 2:** Backend Development (Weeks 7-10)
- [ ] **Phase 3:** Database Development (Weeks 11-13)
- [ ] **Phase 4:** Database Migration (Week 14)
- [ ] **Phase 5:** Database Seeding (Weeks 15-16)
- [ ] **Phase 6:** Testing & QA (Weeks 17-19)
- [ ] **Phase 7:** CI/CD Pipeline (Week 20)
- [ ] **Phase 8:** Monitoring & Analytics (Week 21)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

## 📄 License

This project is proprietary and confidential. Unauthorized copying, distribution, or modification is prohibited.

## 👥 Team

- **Product Manager:** TBD
- **Tech Lead:** TBD
- **Frontend Developers:** 2 positions
- **Backend Developers:** 2 positions
- **DevOps Engineer:** 1 position
- **QA Engineer:** 1 position
- **Data Engineer:** 1 position

## 📞 Contact

- **Email:** support@neetprep.ai
- **Website:** https://neetprep.ai
- **GitHub:** https://github.com/YOUR_USERNAME/neet-prep-platform

---

**Built with ❤️ for NEET aspirants across India**
