# NEET Prep AI Platform - Master Development Plan

**Version**: 1.0  
**Date**: January 10, 2025  
**Owner**: Development Team  
**Project Duration**: 21 Weeks (5.25 Months)  
**Target Stack**: Next.js 14 + Vercel + Supabase + OpenAI

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Project Overview](#project-overview)
3. [Technology Stack](#technology-stack)
4. [Development Phases Overview](#development-phases-overview)
5. [MCP Servers Integration](#mcp-servers-integration)
6. [BMAD-METHOD Workflow](#bmad-method-workflow)
7. [Phase-by-Phase Breakdown](#phase-by-phase-breakdown)
8. [Success Criteria](#success-criteria)
9. [Risk Management](#risk-management)
10. [Resources & References](#resources--references)

---

## Executive Summary

This document provides a comprehensive, step-by-step development plan for building the NEET Prep AI Platform from scratch. The platform will serve 23 lakh+ NEET aspirants with AI-powered personalized learning, 50,000+ historical questions, and competitive pricing at ₹199-399/month.

### Key Highlights

- **Duration**: 21 weeks (5.25 months)
- **Phases**: 8 distinct development phases
- **Architecture**: Turbo monorepo with Next.js 14 + Supabase
- **Deployment**: Automated CI/CD with Vercel
- **Question Bank**: 50,000+ NEET questions (1988-2025)
- **AI Integration**: GPT-4o for explanations, voice tutoring, AR scanning

### Development Methodology

- **BMAD-METHOD**: For creating GitHub issues, epics, stories, and tasks
- **Git Worktrees**: For parallel feature development
- **Iterative Development**: Regular testing and reviews per phase
- **MCP Servers**: 15+ specialized servers for different development tasks

---

## Project Overview

### Vision

Create India's most comprehensive and intelligent NEET preparation platform combining 30+ years of historical question data with cutting-edge AI to deliver personalized learning experiences at affordable prices.

### Business Objectives

- **Market Capture**: 10% of NEET prep market (230,000+ users) in 24 months
- **Revenue Target**: ₹15 crores ARR by Year 2
- **Student Impact**: 30-50% score improvement vs traditional methods
- **Technology Leadership**: Pioneer multimodal AI in Indian EdTech

### Competitive Advantages

Based on comprehensive analysis of PW Live and NEETprep:

| Aspect | Competitors | Our Platform |
|--------|-------------|--------------|
| **Pricing** | ₹2,699-₹5,600/year | ₹199-399/month (₹2,388-₹4,788/year) |
| **AI Features** | Basic/Limited | Advanced GPT-4o, Voice AI, AR Scanner |
| **Question Bank** | Limited history | 50,000+ questions (1988-2025) |
| **Personalization** | Minimal | Hyper-personalized learning paths |
| **Mobile Experience** | Good | Exceptional (mobile-first PWA) |
| **Social Learning** | Basic groups | Advanced collaboration tools |

### Target Users

1. **Primary**: Arjun (17-year-old Class 12 student, Tier-2 city)
   - Budget: ₹3,000-8,000/month
   - Needs: Affordable, personalized, mobile-first
   
2. **Secondary**: Priya (19-year-old dropper, second attempt)
   - Budget: ₹2,000-5,000/month
   - Needs: Weak area targeting, flexible schedule
   
3. **Tertiary**: Coach Sharma (42, coaching institute owner)
   - Budget: ₹50,000-2,00,000/year institutional
   - Needs: Student analytics, B2B features

---

## Technology Stack

### Frontend Architecture

```typescript
{
  "framework": "Next.js 14 (App Router, RSC)",
  "runtime": "Edge Runtime",
  "language": "TypeScript 5.2+",
  "styling": "Tailwind CSS v4 + shadcn/ui",
  "stateManagement": "Zustand + TanStack Query v5",
  "animations": "Framer Motion",
  "forms": "React Hook Form + Zod",
  "pwa": "Advanced Service Workers"
}
```

### Backend & Database

```typescript
{
  "api": "Next.js 14 API Routes + Edge Functions",
  "database": "Supabase (PostgreSQL 15)",
  "authentication": "Supabase Auth",
  "realtime": "Supabase Realtime + WebSockets",
  "storage": "Supabase Storage + Vercel Blob",
  "caching": "Vercel KV (Redis)",
  "search": "PostgreSQL Full-Text Search"
}
```

### AI & ML Services

```typescript
{
  "llm": "OpenAI GPT-4o-2024-11-20",
  "voiceSTT": "OpenAI Whisper-v3",
  "voiceTTS": "Browser SpeechSynthesis / ElevenLabs",
  "visionOCR": "GPT-4o Vision + Google Vision API",
  "embeddings": "OpenAI text-embedding-3-large",
  "vectorDB": "Supabase pgvector"
}
```

### DevOps & Infrastructure

```typescript
{
  "deployment": "Vercel (Edge Network)",
  "cicd": "GitHub Actions",
  "monitoring": "Sentry + Vercel Analytics",
  "analytics": "Vercel Speed Insights",
  "cdn": "Vercel Edge Network (India-optimized)",
  "testing": "Jest + Playwright + TestSprite"
}
```

### Monorepo Structure

```
neet-prep-ai/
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
├── tools/
│   ├── eslint-config/        # ESLint configurations
│   └── tailwind-config/      # Tailwind config
└── supabase/
    ├── migrations/           # Database migrations
    └── seeds/                # Seed data scripts
```

---

## Development Phases Overview

| Phase | Duration | Focus Area | Key Deliverables |
|-------|----------|------------|------------------|
| **Phase 0** | Weeks 1-2 | Foundation & Setup | Monorepo, GitHub, Vercel, Supabase |
| **Phase 1** | Weeks 3-6 | Frontend Development | All pages, components, V0 integration |
| **Phase 2** | Weeks 7-10 | Backend Development | API routes, auth, 150+ endpoints |
| **Phase 3** | Weeks 11-13 | Database Development | Schema design, RLS policies, indexes |
| **Phase 4** | Week 14 | Database Migration | Migration system, version control |
| **Phase 5** | Weeks 15-16 | Database Seeding | 50,000+ questions, test users |
| **Phase 6** | Weeks 17-19 | Testing & QA | Unit, integration, E2E tests |
| **Phase 7** | Week 20 | CI/CD Pipeline | Automated deployment, rollbacks |
| **Phase 8** | Week 21 | Monitoring & Analytics | Dashboards, alerts, business metrics |

### Phase Dependencies

```mermaid
graph LR
    P0[Phase 0: Foundation] --> P1[Phase 1: Frontend]
    P0 --> P2[Phase 2: Backend]
    P1 --> P2
    P2 --> P3[Phase 3: Database]
    P3 --> P4[Phase 4: Migrations]
    P4 --> P5[Phase 5: Seeding]
    P5 --> P6[Phase 6: Testing]
    P6 --> P7[Phase 7: CI/CD]
    P7 --> P8[Phase 8: Monitoring]
```

---

## MCP Servers Integration

### Available MCP Servers

Based on your configuration (`.config/Claude/claude_desktop_config.json`), these MCP servers will be used throughout development:

| MCP Server | Primary Use Cases | Phases Used |
|------------|-------------------|-------------|
| **bmad-method** | GitHub issues, epics, stories, tasks | All phases |
| **github** | Repository management, PRs, workflows | All phases |
| **filesystem** | File operations, project structure | All phases |
| **vercel** | Deployment, preview URLs, analytics | 0, 1, 2, 7, 8 |
| **supabase** | Database operations, auth, storage | 0, 2, 3, 4, 5, 8 |
| **21st.dev** | V0 component generation | 1 (Frontend) |
| **shadcn-ui** | UI component integration | 1 (Frontend) |
| **postgresql** | Direct SQL operations | 3, 4, 5 |
| **python-mcp** | Data processing scripts | 5 (Seeding) |
| **testsprite** | Test framework integration | 6 (Testing) |
| **playwright** | E2E browser testing | 6 (Testing) |
| **puppeteer** | Automated UI testing | 6 (Testing) |
| **context7-mcp** | API docs, dashboards | 2, 8 |
| **sequential-thinking** | Complex logic flows | 2, 3, 4, 5 |
| **memory** | Store decisions, configs | All phases |

### MCP Server Usage Pattern

```typescript
interface PhaseToMCPMapping {
  phase0: ["bmad-method", "github", "filesystem", "supabase", "vercel"],
  phase1: ["21st.dev", "shadcn-ui", "vercel", "filesystem", "github"],
  phase2: ["supabase", "vercel", "github", "context7-mcp", "sequential-thinking"],
  phase3: ["supabase", "postgresql", "github", "sequential-thinking", "memory"],
  phase4: ["supabase", "github", "filesystem", "sequential-thinking", "memory"],
  phase5: ["supabase", "python-mcp", "filesystem", "github", "sequential-thinking"],
  phase6: ["testsprite", "playwright", "puppeteer", "github", "vercel"],
  phase7: ["github", "vercel", "supabase", "sequential-thinking", "memory"],
  phase8: ["vercel", "supabase", "github", "memory", "context7-mcp"]
}
```

---

## BMAD-METHOD Workflow

### What is BMAD-METHOD?

BMAD (Build, Measure, Automate, Deploy) is an agile development methodology that emphasizes:
- **Epics**: Large features or project phases
- **Stories**: User-facing functionality within an epic
- **Tasks**: Technical implementation steps for stories

Reference: https://github.com/bmad-code-org/BMAD-METHOD

### GitHub Issue Structure

```
Epic: Phase X - [Phase Name]
├── Story 1.1: [Feature Name]
│   ├── Task 1.1.1: [Technical Step]
│   ├── Task 1.1.2: [Technical Step]
│   └── Task 1.1.3: [Technical Step]
├── Story 1.2: [Feature Name]
│   ├── Task 1.2.1: [Technical Step]
│   └── Task 1.2.2: [Technical Step]
└── Story 1.3: [Feature Name]
    └── Task 1.3.1: [Technical Step]
```

### Workflow Integration

1. **Issue Creation** (using bmad-method MCP):
   ```bash
   # Create epic for phase
   bmad create epic "Phase 0: Foundation & Setup"
   
   # Create stories under epic
   bmad create story --epic "Phase 0" --title "Initialize Turbo Monorepo"
   
   # Create tasks under story
   bmad create task --story "Initialize Turbo Monorepo" --title "Create root directory"
   ```

2. **Branch Strategy**:
   ```
   main (production)
   └── develop (staging)
       └── feature/phase-N-story-name
           └── feature/phase-N-task-name (worktree)
   ```

3. **Worktree Usage**:
   ```bash
   # Create worktree for parallel development
   git worktree add -b feature/phase-1-frontend ../neet-prep-ai-frontend
   
   # Work in worktree
   cd ../neet-prep-ai-frontend
   
   # When done, merge and remove
   git worktree remove ../neet-prep-ai-frontend
   ```

4. **Commit Conventions**:
   ```
   feat(phase-1): add landing page component
   fix(phase-2): resolve auth middleware bug
   docs(phase-0): update setup instructions
   test(phase-6): add E2E tests for quiz flow
   ```

5. **PR Process**:
   - Link to BMAD issue: `Closes #123`
   - Include screenshots for UI changes
   - Ensure all tests pass
   - Get review from at least one other developer
   - Merge via squash commit

---

## Phase-by-Phase Breakdown

### Phase 0: Foundation & Setup (Weeks 1-2)

**Objective**: Establish robust project foundation with all services configured

#### Prerequisites
- GitHub account with repository creation permissions
- Vercel account (free tier sufficient)
- Supabase account (free tier sufficient)
- OpenAI API access with GPT-4o
- Node.js 18+ installed locally
- pnpm package manager

#### MCP Servers: `bmad-method`, `github`, `filesystem`, `supabase`, `vercel`

#### Key Deliverables
1. Turbo monorepo initialized and working
2. GitHub repository with BMAD issues created
3. Vercel project linked and deploying
4. Supabase project with connection verified
5. All environment variables documented
6. Git worktree setup functional

#### Detailed Steps

**Step 1: Local Environment Setup**
```bash
# Create project directory
mkdir -p /home/harish/Desktop/NEETAI
cd /home/harish/Desktop/NEETAI

# Initialize with pnpm
pnpm init

# Install Turborepo
pnpm add turbo -D
pnpm turbo init

# Create workspace structure
mkdir -p apps/web packages/ui packages/database packages/ai
```

**Step 2: GitHub Repository**
```bash
# Initialize git
git init
git add .
git commit -m "feat(phase-0): initial commit"

# Create GitHub repo (via github MCP)
# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/neet-prep-ai.git
git push -u origin main

# Create develop branch
git checkout -b develop
git push -u origin develop
```

**Step 3: BMAD Issue Creation** (using bmad-method MCP)
- Create 8 epics (one per phase)
- Each epic gets 3-5 stories
- Each story gets 3-7 tasks
- Assign milestones and labels

**Step 4: Service Configuration**
```bash
# Vercel setup (via vercel MCP)
vercel login
vercel link

# Supabase setup (via supabase MCP)
supabase init
supabase start

# Create .env.example
cat > .env.example << EOF
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# OpenAI
OPENAI_API_KEY=

# Vercel
NEXT_PUBLIC_APP_URL=

# Stripe (for later)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
EOF
```

#### Success Criteria
- [ ] Monorepo builds without errors (`pnpm turbo build`)
- [ ] GitHub repository has all BMAD issues
- [ ] Vercel deploys successfully (even blank page)
- [ ] Supabase connection tested
- [ ] All environment variables documented
- [ ] Team can clone and run locally

#### Handoff to Phase 1
- Document in `/docs/PHASE_0_COMPLETION.md`
- List all configured services with credentials
- Provide local setup instructions
- Document worktree workflow
- Mark Phase 0 epic as complete in GitHub

---

### Phase 1: Frontend Development (Weeks 3-6)

**Objective**: Build complete, responsive frontend with all page routes

#### Prerequisites from Phase 0
- Turbo monorepo working
- Vercel deployment pipeline functional
- GitHub with BMAD issues ready
- Environment variables configured

#### MCP Servers: `21st.dev`, `shadcn-ui`, `vercel`, `filesystem`, `github`

#### Key Deliverables
1. All 15+ pages implemented and responsive
2. Component library with 30+ reusable components
3. Storybook documentation complete
4. Mobile experience matching PW Live quality
5. Page load times < 2 seconds
6. Accessibility score > 95

#### Page Structure (Based on Competitor Analysis)

**Public Pages**:
```
/                       # Landing page with hero, features, pricing
/pricing                # Detailed pricing (₹199-399/month plans)
/about                  # About us, mission, team
/contact                # Contact form
/features               # Feature showcase
/login                  # Login page
/signup                 # Registration page
/forgot-password        # Password reset
```

**Authenticated Pages**:
```
/dashboard              # Main student dashboard
/dashboard/progress     # Progress tracking
/dashboard/analytics    # Performance analytics

/practice               # Practice questions hub
/practice/[subject]     # Subject-wise practice (Physics/Chemistry/Biology)
/practice/[subject]/[chapter]  # Chapter-wise questions

/tests                  # Test series hub
/tests/mock             # Mock test listing
/tests/mock/[id]        # Take mock test
/tests/results/[id]     # Test results and analysis

/ai-tutor               # Voice AI tutor interface
/ar-scanner             # AR question scanner

/study-groups           # Study groups listing
/study-groups/[id]      # Group details and chat

/profile                # User profile settings
/subscription           # Subscription management
```

#### V0 Component Generation Workflow

1. **Design Components with V0**:
   ```bash
   # Access V0 via 21st.dev MCP
   # Generate component designs for:
   - Landing page hero section
   - Pricing cards
   - Question display component
   - Progress cards
   - Test interface
   ```

2. **Export and Customize**:
   ```typescript
   // Example: Question Component
   // Generated by V0, customized for NEET
   interface QuestionProps {
     questionId: number
     subject: "Physics" | "Chemistry" | "Biology"
     questionText: string
     options: { [key: string]: string }
     userAnswer?: string
     onAnswer: (option: string) => void
   }
   ```

3. **Integrate with shadcn/ui** (via shadcn-ui MCP):
   ```bash
   # Add shadcn/ui components
   pnpm dlx shadcn-ui@latest init
   pnpm dlx shadcn-ui@latest add button card input form
   ```

#### Component Library Structure

```
packages/ui/components/
├── button.tsx               # Custom button variants
├── card.tsx                 # Content cards
├── question-display.tsx     # Question with options
├── progress-ring.tsx        # Circular progress indicator
├── subject-icon.tsx         # Physics/Chemistry/Biology icons
├── test-timer.tsx           # Countdown timer
├── analytics-chart.tsx      # Performance charts
├── modal.tsx                # Modal/Dialog component
├── drawer.tsx               # Side drawer
└── form/
    ├── input.tsx
    ├── select.tsx
    ├── checkbox.tsx
    └── radio.tsx
```

#### State Management Setup

```typescript
// packages/state/stores/auth-store.ts
import { create } from 'zustand'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email, password) => {
    // Implementation
  },
  logout: async () => {
    // Implementation
  }
}))

// packages/state/queries/questions.ts
import { useQuery } from '@tanstack/react-query'

export const useQuestions = (filters) => {
  return useQuery({
    queryKey: ['questions', filters],
    queryFn: () => fetchQuestions(filters)
  })
}
```

#### Testing in Phase 1

```typescript
// Unit tests for components
describe('QuestionDisplay', () => {
  it('renders question text correctly', () => {})
  it('handles option selection', () => {})
  it('disables after answer submitted', () => {})
})

// Visual regression with Storybook
// stories/QuestionDisplay.stories.tsx
export default {
  title: 'Components/QuestionDisplay',
  component: QuestionDisplay
}
```

#### Success Criteria
- [ ] All pages responsive (tested on mobile, tablet, desktop)
- [ ] Lighthouse Performance score > 90
- [ ] Lighthouse Accessibility score > 95
- [ ] Storybook documentation for all components
- [ ] Navigation works without JavaScript
- [ ] Forms have proper validation
- [ ] Loading and error states implemented
- [ ] SEO metadata configured

#### Handoff to Phase 2
- Frontend complete with placeholder data
- Component library documented
- State management configured
- Ready for API integration
- Phase 1 epic marked complete

---

### Phase 2: Backend Development (Weeks 7-10)

**Objective**: Implement complete backend API with authentication and security

#### Prerequisites from Phase 1
- Frontend pages and components complete
- Route structure defined
- State management ready
- Authentication UI built

#### MCP Servers: `supabase`, `vercel`, `github`, `context7-mcp`, `sequential-thinking`

#### Key Deliverables
1. 150+ API endpoints implemented
2. Authentication system (email, Google OAuth)
3. Rate limiting and security headers
4. API documentation (OpenAPI spec)
5. All endpoints < 200ms response time
6. Row Level Security (RLS) configured

#### API Route Structure

```
apps/web/app/api/
├── auth/
│   ├── signup/route.ts
│   ├── login/route.ts
│   ├── logout/route.ts
│   └── reset-password/route.ts
├── questions/
│   ├── route.ts              # GET /api/questions (with filters)
│   ├── [id]/route.ts         # GET /api/questions/:id
│   └── search/route.ts       # POST /api/questions/search
├── tests/
│   ├── route.ts              # GET /api/tests
│   ├── [id]/route.ts         # GET /api/tests/:id
│   ├── [id]/start/route.ts   # POST /api/tests/:id/start
│   └── [id]/submit/route.ts  # POST /api/tests/:id/submit
├── progress/
│   ├── route.ts              # GET /api/progress
│   └── update/route.ts       # POST /api/progress/update
├── ai/
│   ├── explain/route.ts      # POST /api/ai/explain
│   ├── voice/route.ts        # POST /api/ai/voice
│   └── scan/route.ts         # POST /api/ai/scan
└── analytics/
    ├── dashboard/route.ts    # GET /api/analytics/dashboard
    └── performance/route.ts  # GET /api/analytics/performance
```

#### Authentication Implementation

```typescript
// packages/auth/middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protect authenticated routes
  if (!session && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return res
}
```

#### API Implementation Pattern

```typescript
// apps/web/app/api/questions/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const QuerySchema = z.object({
  subject: z.enum(['Physics', 'Chemistry', 'Biology']).optional(),
  difficulty: z.number().min(1).max(5).optional(),
  limit: z.number().default(20),
  offset: z.number().default(0),
})

export async function GET(request: NextRequest) {
  try {
    // Parse and validate query parameters
    const searchParams = request.nextUrl.searchParams
    const query = QuerySchema.parse({
      subject: searchParams.get('subject'),
      difficulty: searchParams.get('difficulty') ? Number(searchParams.get('difficulty')) : undefined,
      limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : 20,
      offset: searchParams.get('offset') ? Number(searchParams.get('offset')) : 0,
    })

    // Get authenticated user
    const supabase = createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch questions with RLS
    let queryBuilder = supabase
      .from('questions')
      .select('*', { count: 'exact' })
      .range(query.offset, query.offset + query.limit - 1)

    if (query.subject) {
      queryBuilder = queryBuilder.eq('subject', query.subject)
    }

    if (query.difficulty) {
      queryBuilder = queryBuilder.eq('difficulty_level', query.difficulty)
    }

    const { data, error, count } = await queryBuilder

    if (error) {
      throw error
    }

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        total: count,
        limit: query.limit,
        offset: query.offset,
        hasMore: count ? (query.offset + query.limit) < count : false
      }
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        success: false,
        error: 'Invalid query parameters',
        details: error.errors
      }, { status: 400 })
    }

    console.error('API Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}
```

#### AI Integration APIs

```typescript
// apps/web/app/api/ai/explain/route.ts
import { OpenAI } from 'openai'
import { NextRequest, NextResponse } from 'next/server'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(request: NextRequest) {
  try {
    const { questionId, studentLevel = 'intermediate' } = await request.json()

    // Fetch question from database
    const question = await fetchQuestion(questionId)

    // Generate explanation with GPT-4o
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-2024-11-20",
      messages: [
        {
          role: "system",
          content: `You are NEET Buddy, an expert NEET tutor. Provide clear, 
                   step-by-step explanations for NEET questions. Adapt your 
                   explanation to the student's level: ${studentLevel}.`
        },
        {
          role: "user",
          content: `Explain this ${question.subject} question:
                   
                   Question: ${question.question_text}
                   Options: ${JSON.stringify(question.options)}
                   Correct Answer: ${question.correct_option}
                   
                   Provide:
                   1. Why the correct answer is right
                   2. Why other options are wrong
                   3. Key concepts needed
                   4. Memory tip if applicable`
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const explanation = completion.choices[0].message.content

    return NextResponse.json({
      success: true,
      data: {
        explanation,
        questionId,
        generatedAt: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('AI Explanation Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to generate explanation'
    }, { status: 500 })
  }
}
```

#### Rate Limiting

```typescript
// packages/rate-limit/index.ts
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
})

// 10 requests per 10 seconds
export const questionRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "10 s"),
  analytics: true,
})

// 5 AI requests per minute
export const aiRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
})

// Usage in API route
export async function GET(request: NextRequest) {
  const identifier = request.headers.get("x-forwarded-for") ?? "anonymous"
  const { success, limit, remaining } = await questionRateLimit.limit(identifier)
  
  if (!success) {
    return NextResponse.json({
      error: "Rate limit exceeded",
      limit,
      remaining
    }, { status: 429 })
  }
  
  // Continue with request...
}
```

#### Success Criteria
- [ ] All 150+ endpoints implemented
- [ ] Authentication flows working (email + Google OAuth)
- [ ] Rate limiting preventing abuse
- [ ] API documentation generated (OpenAPI spec)
- [ ] All endpoints response time < 200ms
- [ ] Security headers configured
- [ ] Error handling consistent
- [ ] CORS configured properly

#### Handoff to Phase 3
- Complete API layer functional
- Authentication system working
- All endpoints documented
- Ready for database schema design
- Phase 2 epic marked complete

---

### Phase 3: Database Development (Weeks 11-13)

**Objective**: Design and implement comprehensive PostgreSQL schema

#### Prerequisites from Phase 2
- API endpoints defined
- Authentication working
- Supabase client configured
- Data requirements documented

#### MCP Servers: `supabase`, `postgresql`, `github`, `sequential-thinking`, `memory`

#### Key Deliverables
1. Complete database schema supporting all features
2. Row Level Security (RLS) policies implemented
3. Indexes for query optimization
4. Materialized views for analytics
5. Query performance < 50ms
6. Backup strategy documented

#### Database Schema Overview

**Core Tables** (20+ tables):
```sql
-- Users and Authentication (extends Supabase auth.users)
students (id, email, full_name, phone, tier, role, preferences)
user_profiles (id, student_id, target_score, weak_areas, study_schedule)
user_progress (id, student_id, chapter_id, completion_%, last_studied)

-- Question Bank (50,000+ questions)
questions (id, year, subject, chapter, topic, text, difficulty, bloom_level)
question_options (id, question_id, option_key, option_text, is_correct)
question_explanations (id, question_id, text, video_url, diagrams)
question_metadata (id, question_id, ncert_ref, tags, avg_time, success_rate)

-- Chapters and Topics (97 chapters total)
subjects (id, name, display_order)                     # Physics, Chemistry, Biology
chapters (id, subject_id, name, class, ncert_chapter)  # 29+30+38
topics (id, chapter_id, name, prerequisites)           # 5-15 topics per chapter

-- Tests and Assessments
test_series (id, name, type, total_questions, duration, pattern)
test_instances (id, student_id, test_series_id, started_at, submitted_at)
test_responses (id, test_instance_id, question_id, selected_option, time_taken)
test_analytics (id, test_instance_id, score, rank, percentile, subject_breakdown)

-- Progress Tracking
question_attempts (id, student_id, question_id, correct, time_taken, attempted_at)
weak_areas (id, student_id, topic_id, accuracy, last_updated)
study_streaks (id, student_id, current_streak, longest_streak, last_study_date)

-- Social Features
study_groups (id, name, invite_code, created_by, max_members, is_private)
group_members (id, group_id, student_id, role, joined_at)
group_messages (id, group_id, sender_id, message_text, message_type, created_at)
discussions (id, question_id, started_by, title, created_at)
discussion_replies (id, discussion_id, student_id, reply_text, created_at)

-- AI Features
ai_conversations (id, student_id, conversation_type, created_at)
ai_messages (id, conversation_id, role, content, tokens_used, created_at)
ar_scans (id, student_id, image_url, ocr_text, matched_question_id, created_at)

-- Subscriptions and Payments
subscriptions (id, student_id, plan, price, status, start_date, end_date)
payment_history (id, student_id, amount, currency, status, payment_method, created_at)

-- Analytics
user_events (id, student_id, event_name, event_properties, created_at)
daily_active_users (date, unique_users_count)
performance_metrics (id, metric_name, metric_value, recorded_at)
```

#### Detailed Schema Example: Questions Table

```sql
-- Create questions table with comprehensive metadata
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  
  -- Basic Info
  year INTEGER NOT NULL CHECK (year >= 1988 AND year <= 2025),
  exam_type VARCHAR(20) NOT NULL DEFAULT 'NEET',
  subject VARCHAR(20) NOT NULL CHECK (subject IN ('Physics', 'Chemistry', 'Biology')),
  chapter_id INTEGER NOT NULL REFERENCES chapters(id),
  topic_id INTEGER REFERENCES topics(id),
  
  -- Question Content
  question_text TEXT NOT NULL,
  question_image_url TEXT,
  correct_option CHAR(1) NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D')),
  
  -- Difficulty & Classification
  difficulty_level INTEGER NOT NULL CHECK (difficulty_level BETWEEN 1 AND 5),
  bloom_level VARCHAR(20) CHECK (bloom_level IN ('Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create')),
  cognitive_load VARCHAR(10) CHECK (cognitive_load IN ('low', 'medium', 'high')),
  
  -- Analytics
  average_solve_time INTEGER, -- in seconds
  global_success_rate DECIMAL(5,2), -- percentage
  attempt_count INTEGER DEFAULT 0,
  
  -- Metadata
  concept_tags TEXT[], -- Array of tags
  ncert_class INTEGER CHECK (ncert_class IN (11, 12)),
  ncert_chapter VARCHAR(100),
  ncert_page INTEGER,
  
  -- Trending and Relevance
  trending_score DECIMAL(5,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_questions_subject ON questions(subject);
CREATE INDEX idx_questions_chapter ON questions(chapter_id);
CREATE INDEX idx_questions_difficulty ON questions(difficulty_level);
CREATE INDEX idx_questions_year ON questions(year);
CREATE INDEX idx_questions_active ON questions(is_active) WHERE is_active = true;
CREATE INDEX idx_questions_tags ON questions USING GIN(concept_tags);

-- Full-text search index
CREATE INDEX idx_questions_search ON questions USING GIN(to_tsvector('english', question_text));

-- Create options table
CREATE TABLE question_options (
  id SERIAL PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_key CHAR(1) NOT NULL CHECK (option_key IN ('A', 'B', 'C', 'D')),
  option_text TEXT NOT NULL,
  option_image_url TEXT,
  is_correct BOOLEAN NOT NULL DEFAULT false,
  
  UNIQUE(question_id, option_key)
);

-- Create explanations table
CREATE TABLE question_explanations (
  id SERIAL PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  
  -- Explanation Content
  text_explanation TEXT NOT NULL,
  audio_explanation_url TEXT,
  video_explanation_url TEXT,
  diagram_url TEXT,
  
  -- Learning Aids
  mnemonic_tip TEXT,
  common_mistakes TEXT[],
  related_concepts TEXT[],
  prerequisite_topics TEXT[],
  
  -- Localization
  language VARCHAR(10) DEFAULT 'en',
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(question_id, language)
);
```

#### Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_instances ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_groups ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read published questions
CREATE POLICY "Questions are viewable by everyone"
ON questions FOR SELECT
USING (is_active = true);

-- Policy: Students can only see their own progress
CREATE POLICY "Students see own progress"
ON user_progress FOR SELECT
USING (auth.uid() = student_id);

-- Policy: Students can insert their own progress
CREATE POLICY "Students can update own progress"
ON user_progress FOR INSERT
WITH CHECK (auth.uid() = student_id);

-- Policy: Premium users see all content
CREATE POLICY "Premium users see all questions"
ON questions FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM students
    WHERE students.id = auth.uid()
    AND students.tier IN ('premium', 'enterprise')
  )
);

-- Policy: Free users see limited questions
CREATE POLICY "Free users see limited questions"
ON questions FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM students
    WHERE students.id = auth.uid()
    AND students.tier = 'free'
  )
  AND (
    year >= 2022  -- Only last 3 years for free users
    OR id IN (
      SELECT question_id 
      FROM question_attempts 
      WHERE student_id = auth.uid()
    )  -- Or questions they've attempted
  )
);

-- Policy: Test results are private
CREATE POLICY "Students see own test results"
ON test_instances FOR SELECT
USING (student_id = auth.uid());

-- Policy: Study groups - members only
CREATE POLICY "Group members see messages"
ON group_messages FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM group_members
    WHERE group_members.group_id = group_messages.group_id
    AND group_members.student_id = auth.uid()
  )
);
```

#### Performance Optimization

```sql
-- Materialized view for dashboard analytics
CREATE MATERIALIZED VIEW user_dashboard_stats AS
SELECT 
  student_id,
  COUNT(DISTINCT DATE(attempted_at)) as study_days,
  COUNT(*) as total_attempts,
  SUM(CASE WHEN correct THEN 1 ELSE 0 END) as correct_count,
  ROUND(AVG(CASE WHEN correct THEN 100 ELSE 0 END), 2) as accuracy,
  COUNT(DISTINCT question_id) as unique_questions,
  MAX(attempted_at) as last_study_date
FROM question_attempts
GROUP BY student_id;

-- Refresh daily via cron job
CREATE INDEX idx_dashboard_stats_student ON user_dashboard_stats(student_id);

-- Partitioned table for analytics events (millions of rows)
CREATE TABLE user_events (
  id SERIAL,
  student_id UUID NOT NULL,
  event_name VARCHAR(100) NOT NULL,
  event_properties JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
) PARTITION BY RANGE (created_at);

-- Create monthly partitions
CREATE TABLE user_events_2025_01 PARTITION OF user_events
  FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');

-- Function to automatically create next month's partition
CREATE OR REPLACE FUNCTION create_next_month_partition()
RETURNS void AS $$
DECLARE
  next_month date;
  partition_name text;
BEGIN
  next_month := date_trunc('month', now() + interval '1 month');
  partition_name := 'user_events_' || to_char(next_month, 'YYYY_MM');
  
  EXECUTE format('CREATE TABLE IF NOT EXISTS %I PARTITION OF user_events
                  FOR VALUES FROM (%L) TO (%L)',
                 partition_name,
                 next_month,
                 next_month + interval '1 month');
END;
$$ LANGUAGE plpgsql;
```

#### Success Criteria
- [ ] All tables have primary and foreign keys
- [ ] RLS policies tested and working
- [ ] Indexes created for all frequent queries
- [ ] Query performance < 50ms (95th percentile)
- [ ] Backup strategy documented
- [ ] Schema supports 1M+ users
- [ ] Data integrity constraints working
- [ ] Documentation complete

#### Handoff to Phase 4
- Complete schema implemented in Supabase
- RLS policies active and tested
- Indexes optimized
- Ready for migration scripts
- Phase 3 epic marked complete

---

### Phase 4: Database Migration (Week 14)

**Objective**: Establish robust migration system for schema evolution

#### Prerequisites from Phase 3
- Complete database schema designed
- All tables and relationships defined
- RLS policies implemented
- Performance optimization complete

#### MCP Servers: `supabase`, `github`, `filesystem`, `sequential-thinking`, `memory`

#### Key Deliverables
1. Migration system with version control
2. All migrations tested and reversible
3. Zero-downtime deployment strategy
4. Rollback procedures documented
5. CI/CD integration complete
6. Migration time < 5 minutes

#### Migration File Structure

```
supabase/migrations/
├── 20250110000001_initial_schema.sql
├── 20250110000002_create_questions_table.sql
├── 20250110000003_create_users_progress.sql
├── 20250110000004_create_test_series.sql
├── 20250110000005_create_social_tables.sql
├── 20250110000006_create_ai_tables.sql
├── 20250110000007_add_indexes.sql
├── 20250110000008_add_rls_policies.sql
├── 20250110000009_create_materialized_views.sql
└── 20250110000010_create_functions.sql
```

#### Migration Template

```sql
-- Migration: 20250110000002_create_questions_table.sql
-- Description: Create questions table with all metadata
-- Author: Development Team
-- Date: 2025-01-10

-- UP Migration
BEGIN;

CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  year INTEGER NOT NULL CHECK (year >= 1988 AND year <= 2025),
  subject VARCHAR(20) NOT NULL CHECK (subject IN ('Physics', 'Chemistry', 'Biology')),
  chapter_id INTEGER NOT NULL REFERENCES chapters(id),
  question_text TEXT NOT NULL,
  correct_option CHAR(1) NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D')),
  difficulty_level INTEGER NOT NULL CHECK (difficulty_level BETWEEN 1 AND 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_questions_subject ON questions(subject);
CREATE INDEX idx_questions_chapter ON questions(chapter_id);
CREATE INDEX idx_questions_year ON questions(year);

-- Add trigger for updated_at
CREATE TRIGGER set_questions_updated_at
  BEFORE UPDATE ON questions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

COMMIT;

-- DOWN Migration (Rollback)
BEGIN;

DROP TRIGGER IF EXISTS set_questions_updated_at ON questions;
DROP INDEX IF EXISTS idx_questions_year;
DROP INDEX IF EXISTS idx_questions_chapter;
DROP INDEX IF EXISTS idx_questions_subject;
DROP TABLE IF EXISTS questions CASCADE;

COMMIT;
```

#### Migration Runner Script

```bash
#!/bin/bash
# scripts/migrate.sh

set -e

ENVIRONMENT=${1:-development}

echo "Running migrations for environment: $ENVIRONMENT"

# Load environment variables
if [ -f ".env.$ENVIRONMENT" ]; then
  source ".env.$ENVIRONMENT"
fi

# Check Supabase connection
supabase db ping

# Run migrations
echo "Applying database migrations..."
supabase migration up

# Verify migrations
echo "Verifying migrations..."
supabase migration list

# Run tests
echo "Running database tests..."
npm run test:db

echo "✅ Migrations completed successfully"
```

#### Zero-Downtime Migration Strategy

```sql
-- Example: Adding a new column without downtime

-- Step 1: Add nullable column (non-breaking change)
ALTER TABLE students 
ADD COLUMN subscription_tier VARCHAR(20);

-- Step 2: Deploy application code that works with both old and new schema
-- (Application handles NULL values gracefully)

-- Step 3: Backfill data in batches
DO $$
DECLARE
  batch_size INT := 1000;
  offset_val INT := 0;
  rows_updated INT;
BEGIN
  LOOP
    UPDATE students
    SET subscription_tier = 'free'
    WHERE subscription_tier IS NULL
    AND id IN (
      SELECT id FROM students
      WHERE subscription_tier IS NULL
      LIMIT batch_size
      OFFSET offset_val
    );
    
    GET DIAGNOSTICS rows_updated = ROW_COUNT;
    EXIT WHEN rows_updated = 0;
    
    offset_val := offset_val + batch_size;
    PERFORM pg_sleep(0.1); -- Pause between batches
  END LOOP;
END $$;

-- Step 4: Add NOT NULL constraint (after backfill complete)
ALTER TABLE students
ALTER COLUMN subscription_tier SET NOT NULL;

-- Step 5: Add default value for new rows
ALTER TABLE students
ALTER COLUMN subscription_tier SET DEFAULT 'free';
```

#### CI/CD Integration

```yaml
# .github/workflows/migrate.yml
name: Database Migration

on:
  push:
    paths:
      - 'supabase/migrations/**'
    branches:
      - main
      - develop

jobs:
  migrate-staging:
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Supabase CLI
        uses: supabase/setup-cli@v1
        
      - name: Run migrations on staging
        run: |
          supabase link --project-ref ${{ secrets.SUPABASE_STAGING_PROJECT_REF }}
          supabase db push
        env:
          SUPABASE_ACCESS_TOKEN: ${{ secrets.SUPABASE_ACCESS_TOKEN }}
          
      - name: Verify migrations
        run: supabase migration list
        
  migrate-production:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v3
      
      - name: Backup production database
        run: |
          supabase db dump --project-ref ${{ secrets.SUPABASE_PROD_PROJECT_REF }} \
            > backup-$(date +%Y%m%d-%H%M%S).sql
        env:
          SUPABASE_ACCESS_TOKEN: ${{ secrets.SUPABASE_ACCESS_TOKEN }}
          
      - name: Run migrations on production
        run: |
          supabase link --project-ref ${{ secrets.SUPABASE_PROD_PROJECT_REF }}
          supabase db push
        env:
          SUPABASE_ACCESS_TOKEN: ${{ secrets.SUPABASE_ACCESS_TOKEN }}
          
      - name: Smoke tests
        run: npm run test:smoke
```

#### Rollback Procedures

```bash
#!/bin/bash
# scripts/rollback.sh

MIGRATION_VERSION=$1

if [ -z "$MIGRATION_VERSION" ]; then
  echo "Usage: ./rollback.sh <migration_version>"
  exit 1
fi

echo "⚠️  WARNING: Rolling back to migration $MIGRATION_VERSION"
echo "This action cannot be undone without data loss!"
read -p "Are you sure? (yes/no): " confirmation

if [ "$confirmation" != "yes" ]; then
  echo "Rollback cancelled"
  exit 0
fi

# Backup current state
echo "Creating backup..."
supabase db dump > "rollback-backup-$(date +%Y%m%d-%H%M%S).sql"

# Rollback migration
echo "Rolling back migration..."
supabase migration down --version "$MIGRATION_VERSION"

# Verify rollback
echo "Verifying database state..."
supabase migration list

echo "✅ Rollback completed"
```

#### Success Criteria
- [ ] All migrations have UP and DOWN scripts
- [ ] Migrations tested on fresh database
- [ ] Zero data loss on rollback
- [ ] CI/CD integration working
- [ ] Rollback procedures documented
- [ ] Migration time < 5 minutes
- [ ] Backup taken before production migration
- [ ] Monitoring alerts configured

#### Handoff to Phase 5
- Migration system tested and reliable
- All schemas migrated
- Rollback procedures verified
- Ready for data seeding
- Phase 4 epic marked complete

---

### Phase 5: Database Seeding (Weeks 15-16)

**Objective**: Import 50,000+ NEET questions and reference data

#### Prerequisites from Phase 4
- Database schema fully migrated
- Migration system operational
- Tables ready for data import
- Validation procedures defined

#### MCP Servers: `supabase`, `python-mcp`, `filesystem`, `github`, `sequential-thinking`

#### Key Deliverables
1. 50,000+ NEET questions (1988-2025) imported
2. 97 chapters (29 Physics, 30 Chemistry, 38 Biology) seeded
3. Topic hierarchy complete
4. 100 test users with realistic data
5. 100% answer accuracy verified
6. Performance validated with full dataset

#### Data Sources

```
/home/harish/Desktop/NEET2025/question_extractor/
├── neet_2024_physics_claude.json           # Latest extraction
├── NEET_2024_Physics.pdf                   # Source PDF
├── historical_papers/                       # 1988-2023 papers
├── process_claude.py                        # Extraction script
└── config.py                               # Extraction config
```

#### Seeding Strategy

```python
# scripts/seed/import_questions.py
"""
Import NEET questions from extracted JSON files
Based on proven extraction pipeline from question_extractor
"""

import json
import asyncio
from pathlib import Path
from supabase import create_client
from tqdm import tqdm

class QuestionImporter:
    def __init__(self, supabase_url: str, supabase_key: str):
        self.supabase = create_client(supabase_url, supabase_key)
        
    async def import_from_json(self, json_path: Path):
        """Import questions from JSON file"""
        with open(json_path) as f:
            data = json.load(f)
        
        questions = data.get('questions', [])
        print(f"Found {len(questions)} questions to import")
        
        # Import in batches of 100
        batch_size = 100
        for i in tqdm(range(0, len(questions), batch_size)):
            batch = questions[i:i+batch_size]
            await self.import_batch(batch)
            
    async def import_batch(self, questions):
        """Import a batch of questions"""
        # Transform to database format
        db_questions = []
        db_options = []
        db_explanations = []
        
        for q in questions:
            # Prepare question record
            question_record = {
                'year': q['year'],
                'exam_type': 'NEET',
                'subject': q['subject'],
                'chapter_id': await self.get_chapter_id(q['chapter']),
                'question_text': q['question_text'],
                'correct_option': q['correct_option'],
                'difficulty_level': q.get('difficulty', 3),
                'bloom_level': q.get('bloom_level', 'Apply'),
                'concept_tags': q.get('concept_tags', []),
            }
            
            # Insert question and get ID
            result = self.supabase.table('questions').insert(question_record).execute()
            question_id = result.data[0]['id']
            
            # Prepare options
            for key, text in q['options'].items():
                db_options.append({
                    'question_id': question_id,
                    'option_key': key,
                    'option_text': text,
                    'is_correct': (key == q['correct_option'])
                })
            
            # Prepare explanation
            if q.get('explanation'):
                db_explanations.append({
                    'question_id': question_id,
                    'text_explanation': q['explanation'],
                    'language': 'en'
                })
        
        # Batch insert options and explanations
        if db_options:
            self.supabase.table('question_options').insert(db_options).execute()
        if db_explanations:
            self.supabase.table('question_explanations').insert(db_explanations).execute()
            
    async def get_chapter_id(self, chapter_name: str):
        """Get or create chapter ID"""
        # Check cache first
        if not hasattr(self, '_chapter_cache'):
            self._chapter_cache = {}
            
        if chapter_name in self._chapter_cache:
            return self._chapter_cache[chapter_name]
            
        # Query database
        result = self.supabase.table('chapters') \
            .select('id') \
            .eq('name', chapter_name) \
            .execute()
            
        if result.data:
            chapter_id = result.data[0]['id']
            self._chapter_cache[chapter_name] = chapter_id
            return chapter_id
        else:
            raise ValueError(f"Chapter not found: {chapter_name}")

async def main():
    # Load environment
    from dotenv import load_dotenv
    import os
    load_dotenv()
    
    importer = QuestionImporter(
        os.getenv('SUPABASE_URL'),
        os.getenv('SUPABASE_SERVICE_ROLE_KEY')
    )
    
    # Import questions by year
    data_dir = Path('/home/harish/Desktop/NEET2025/question_extractor/historical_papers')
    for json_file in sorted(data_dir.glob('neet_*_claude.json')):
        print(f"\nImporting {json_file.name}...")
        await importer.import_from_json(json_file)
        
    print("\n✅ All questions imported successfully")

if __name__ == '__main__':
    asyncio.run(main())
```

#### Reference Data Seeding

```sql
-- supabase/seeds/001_subjects_chapters.sql
-- Seed subjects, chapters, and topics based on NCERT curriculum

-- Insert subjects
INSERT INTO subjects (id, name, display_order) VALUES
  (1, 'Physics', 1),
  (2, 'Chemistry', 2),
  (3, 'Biology', 3)
ON CONFLICT (id) DO NOTHING;

-- Insert Physics chapters (29 total)
INSERT INTO chapters (subject_id, name, class, ncert_chapter, display_order) VALUES
  -- Class 11 Physics (15 chapters)
  (1, 'Physical World', 11, 1, 1),
  (1, 'Units and Measurements', 11, 2, 2),
  (1, 'Motion in a Straight Line', 11, 3, 3),
  (1, 'Motion in a Plane', 11, 4, 4),
  (1, 'Laws of Motion', 11, 5, 5),
  (1, 'Work, Energy and Power', 11, 6, 6),
  (1, 'System of Particles and Rotational Motion', 11, 7, 7),
  (1, 'Gravitation', 11, 8, 8),
  (1, 'Mechanical Properties of Solids', 11, 9, 9),
  (1, 'Mechanical Properties of Fluids', 11, 10, 10),
  (1, 'Thermal Properties of Matter', 11, 11, 11),
  (1, 'Thermodynamics', 11, 12, 12),
  (1, 'Kinetic Theory', 11, 13, 13),
  (1, 'Oscillations', 11, 14, 14),
  (1, 'Waves', 11, 15, 15),
  
  -- Class 12 Physics (14 chapters)
  (1, 'Electric Charges and Fields', 12, 1, 16),
  (1, 'Electrostatic Potential and Capacitance', 12, 2, 17),
  (1, 'Current Electricity', 12, 3, 18),
  (1, 'Moving Charges and Magnetism', 12, 4, 19),
  (1, 'Magnetism and Matter', 12, 5, 20),
  (1, 'Electromagnetic Induction', 12, 6, 21),
  (1, 'Alternating Current', 12, 7, 22),
  (1, 'Electromagnetic Waves', 12, 8, 23),
  (1, 'Ray Optics and Optical Instruments', 12, 9, 24),
  (1, 'Wave Optics', 12, 10, 25),
  (1, 'Dual Nature of Radiation and Matter', 12, 11, 26),
  (1, 'Atoms', 12, 12, 27),
  (1, 'Nuclei', 12, 13, 28),
  (1, 'Semiconductor Electronics', 12, 14, 29);

-- Insert Chemistry chapters (30 total)
INSERT INTO chapters (subject_id, name, class, ncert_chapter, display_order) VALUES
  -- Class 11 Chemistry (14 chapters)
  (2, 'Some Basic Concepts of Chemistry', 11, 1, 1),
  (2, 'Structure of Atom', 11, 2, 2),
  (2, 'Classification of Elements and Periodicity', 11, 3, 3),
  (2, 'Chemical Bonding and Molecular Structure', 11, 4, 4),
  (2, 'States of Matter', 11, 5, 5),
  (2, 'Thermodynamics', 11, 6, 6),
  (2, 'Equilibrium', 11, 7, 7),
  (2, 'Redox Reactions', 11, 8, 8),
  (2, 'Hydrogen', 11, 9, 9),
  (2, 'The s-Block Elements', 11, 10, 10),
  (2, 'The p-Block Elements', 11, 11, 11),
  (2, 'Organic Chemistry - Basic Principles', 11, 12, 12),
  (2, 'Hydrocarbons', 11, 13, 13),
  (2, 'Environmental Chemistry', 11, 14, 14),
  
  -- Class 12 Chemistry (16 chapters)
  (2, 'The Solid State', 12, 1, 15),
  (2, 'Solutions', 12, 2, 16),
  (2, 'Electrochemistry', 12, 3, 17),
  (2, 'Chemical Kinetics', 12, 4, 18),
  (2, 'Surface Chemistry', 12, 5, 19),
  (2, 'General Principles of Isolation of Elements', 12, 6, 20),
  (2, 'The p-Block Elements', 12, 7, 21),
  (2, 'The d and f Block Elements', 12, 8, 22),
  (2, 'Coordination Compounds', 12, 9, 23),
  (2, 'Haloalkanes and Haloarenes', 12, 10, 24),
  (2, 'Alcohols, Phenols and Ethers', 12, 11, 25),
  (2, 'Aldehydes, Ketones and Carboxylic Acids', 12, 12, 26),
  (2, 'Amines', 12, 13, 27),
  (2, 'Biomolecules', 12, 14, 28),
  (2, 'Polymers', 12, 15, 29),
  (2, 'Chemistry in Everyday Life', 12, 16, 30);

-- Insert Biology chapters (38 total)
INSERT INTO chapters (subject_id, name, class, ncert_chapter, display_order) VALUES
  -- Class 11 Biology - Botany (11 chapters)
  (3, 'The Living World', 11, 1, 1),
  (3, 'Biological Classification', 11, 2, 2),
  (3, 'Plant Kingdom', 11, 3, 3),
  (3, 'Morphology of Flowering Plants', 11, 4, 4),
  (3, 'Anatomy of Flowering Plants', 11, 5, 5),
  (3, 'Cell: The Unit of Life', 11, 6, 6),
  (3, 'Cell Cycle and Cell Division', 11, 7, 7),
  (3, 'Transport in Plants', 11, 8, 8),
  (3, 'Mineral Nutrition', 11, 9, 9),
  (3, 'Photosynthesis in Higher Plants', 11, 10, 10),
  (3, 'Respiration in Plants', 11, 11, 11),
  (3, 'Plant Growth and Development', 11, 12, 12),
  
  -- Class 11 Biology - Zoology (11 chapters)
  (3, 'Animal Kingdom', 11, 13, 13),
  (3, 'Structural Organisation in Animals', 11, 14, 14),
  (3, 'Biomolecules', 11, 15, 15),
  (3, 'Digestion and Absorption', 11, 16, 16),
  (3, 'Breathing and Exchange of Gases', 11, 17, 17),
  (3, 'Body Fluids and Circulation', 11, 18, 18),
  (3, 'Excretory Products and their Elimination', 11, 19, 19),
  (3, 'Locomotion and Movement', 11, 20, 20),
  (3, 'Neural Control and Coordination', 11, 21, 21),
  (3, 'Chemical Coordination and Integration', 11, 22, 22),
  
  -- Class 12 Biology - Botany (8 chapters)
  (3, 'Reproduction in Organisms', 12, 1, 23),
  (3, 'Sexual Reproduction in Flowering Plants', 12, 2, 24),
  (3, 'Principles of Inheritance and Variation', 12, 3, 25),
  (3, 'Molecular Basis of Inheritance', 12, 4, 26),
  (3, 'Strategies for Enhancement in Food Production', 12, 5, 27),
  (3, 'Microbes in Human Welfare', 12, 6, 28),
  (3, 'Organisms and Populations', 12, 7, 29),
  (3, 'Ecosystem', 12, 8, 30),
  (3, 'Biodiversity and Conservation', 12, 9, 31),
  (3, 'Environmental Issues', 12, 10, 32),
  
  -- Class 12 Biology - Zoology (6 chapters)
  (3, 'Human Reproduction', 12, 11, 33),
  (3, 'Reproductive Health', 12, 12, 34),
  (3, 'Evolution', 12, 13, 35),
  (3, 'Human Health and Disease', 12, 14, 36),
  (3, 'Biotechnology Principles and Processes', 12, 15, 37),
  (3, 'Biotechnology and its Applications', 12, 16, 38);

-- Verify counts
DO $$
DECLARE
  physics_count INT;
  chemistry_count INT;
  biology_count INT;
BEGIN
  SELECT COUNT(*) INTO physics_count FROM chapters WHERE subject_id = 1;
  SELECT COUNT(*) INTO chemistry_count FROM chapters WHERE subject_id = 2;
  SELECT COUNT(*) INTO biology_count FROM chapters WHERE subject_id = 3;
  
  RAISE NOTICE 'Physics chapters: % (expected 29)', physics_count;
  RAISE NOTICE 'Chemistry chapters: % (expected 30)', chemistry_count;
  RAISE NOTICE 'Biology chapters: % (expected 38)', biology_count;
  
  IF physics_count != 29 OR chemistry_count != 30 OR biology_count != 38 THEN
    RAISE EXCEPTION 'Chapter count mismatch!';
  END IF;
END $$;
```

#### Test User Generation

```python
# scripts/seed/generate_test_users.py
"""Generate realistic test users with progress data"""

import asyncio
import random
from faker import Faker
from supabase import create_client
from datetime import datetime, timedelta

fake = Faker('en_IN')

class TestUserGenerator:
    def __init__(self, supabase_url: str, supabase_key: str):
        self.supabase = create_client(supabase_url, supabase_key)
        
    async def generate_users(self, count: int = 100):
        """Generate test users with varied profiles"""
        users = []
        
        for i in range(count):
            # Create user profile
            tier = random.choices(
                ['free', 'premium', 'enterprise'],
                weights=[70, 25, 5]
            )[0]
            
            user_data = {
                'email': fake.email(),
                'full_name': fake.name(),
                'phone': fake.phone_number(),
                'tier': tier,
                'role': 'student',
                'onboarding_completed': random.choice([True, False]),
                'preferences': {
                    'language': random.choice(['en', 'hi']),
                    'notifications_enabled': random.choice([True, False]),
                    'theme': random.choice(['light', 'dark'])
                }
            }
            
            # Insert user
            result = self.supabase.table('students').insert(user_data).execute()
            user_id = result.data[0]['id']
            
            # Generate progress data
            await self.generate_progress(user_id, tier)
            
            # Generate test attempts
            if random.random() > 0.3:  # 70% of users have attempted tests
                await self.generate_test_attempts(user_id)
                
        print(f"✅ Generated {count} test users")
        
    async def generate_progress(self, user_id: str, tier: str):
        """Generate realistic progress data"""
        # Get all chapters
        chapters = self.supabase.table('chapters').select('id').execute().data
        
        # Randomly select chapters studied
        study_percentage = {
            'free': 0.2,      # 20% of chapters
            'premium': 0.6,   # 60% of chapters
            'enterprise': 0.9  # 90% of chapters
        }[tier]
        
        studied_chapters = random.sample(
            chapters,
            k=int(len(chapters) * study_percentage)
        )
        
        progress_records = []
        for chapter in studied_chapters:
            progress_records.append({
                'student_id': user_id,
                'chapter_id': chapter['id'],
                'completion_percentage': random.randint(10, 100),
                'last_studied_at': fake.date_time_between(
                    start_date='-90d',
                    end_date='now'
                )
            })
            
        if progress_records:
            self.supabase.table('user_progress').insert(progress_records).execute()
            
    async def generate_test_attempts(self, user_id: str):
        """Generate test attempt history"""
        # Get available tests
        tests = self.supabase.table('test_series').select('id').execute().data
        
        # Generate 1-10 test attempts
        num_attempts = random.randint(1, 10)
        
        for _ in range(num_attempts):
            test = random.choice(tests)
            
            # Generate realistic scores (normal distribution)
            score = max(0, min(180, int(random.gauss(100, 30))))
            
            attempt_data = {
                'student_id': user_id,
                'test_series_id': test['id'],
                'started_at': fake.date_time_between(start_date='-60d', end_date='-1d'),
                'submitted_at': None,  # Will be set below
                'total_score': score,
                'total_marks': 180 * 4,  # 180 questions × 4 marks
                'time_taken_seconds': random.randint(2 * 3600, 3 * 3600)  # 2-3 hours
            }
            
            # Set submitted time 2-3 hours after started
            attempt_data['submitted_at'] = attempt_data['started_at'] + timedelta(
                seconds=attempt_data['time_taken_seconds']
            )
            
            self.supabase.table('test_instances').insert(attempt_data).execute()

async def main():
    from dotenv import load_dotenv
    import os
    load_dotenv()
    
    generator = TestUserGenerator(
        os.getenv('SUPABASE_URL'),
        os.getenv('SUPABASE_SERVICE_ROLE_KEY')
    )
    
    await generator.generate_users(100)

if __name__ == '__main__':
    asyncio.run(main())
```

#### Data Validation

```python
# scripts/seed/validate_data.py
"""Validate seeded data for accuracy and completeness"""

import asyncio
from supabase import create_client

class DataValidator:
    def __init__(self, supabase_url: str, supabase_key: str):
        self.supabase = create_client(supabase_url, supabase_key)
        self.errors = []
        
    async def validate_all(self):
        """Run all validation checks"""
        print("Starting data validation...")
        
        await self.validate_question_counts()
        await self.validate_answer_accuracy()
        await self.validate_chapter_distribution()
        await self.validate_explanations()
        await self.validate_test_users()
        
        if self.errors:
            print(f"\n❌ Validation failed with {len(self.errors)} errors:")
            for error in self.errors:
                print(f"  - {error}")
            return False
        else:
            print("\n✅ All validations passed!")
            return True
            
    async def validate_question_counts(self):
        """Validate question counts per year/subject"""
        print("\nValidating question counts...")
        
        # NEET has 180 questions per year
        years = range(1988, 2026)
        
        for year in years:
            result = self.supabase.table('questions') \
                .select('id', count='exact') \
                .eq('year', year) \
                .execute()
                
            if result.count != 180:
                self.errors.append(
                    f"Year {year}: Expected 180 questions, found {result.count}"
                )
                
        # Validate subject distribution (45 each)
        for year in years:
            for subject in ['Physics', 'Chemistry', 'Biology']:
                result = self.supabase.table('questions') \
                    .select('id', count='exact') \
                    .eq('year', year) \
                    .eq('subject', subject) \
                    .execute()
                    
                if result.count != 45:
                    self.errors.append(
                        f"Year {year}, {subject}: Expected 45 questions, found {result.count}"
                    )
                    
    async def validate_answer_accuracy(self):
        """Validate that all questions have exactly one correct answer"""
        print("\nValidating answer accuracy...")
        
        # Check for questions with no correct answer
        result = self.supabase.rpc('find_questions_without_answer').execute()
        if result.data:
            for item in result.data:
                self.errors.append(
                    f"Question {item['question_id']} has no correct answer"
                )
                
        # Check for questions with multiple correct answers
        result = self.supabase.rpc('find_questions_with_multiple_answers').execute()
        if result.data:
            for item in result.data:
                self.errors.append(
                    f"Question {item['question_id']} has multiple correct answers"
                )
                
    async def validate_chapter_distribution(self):
        """Validate all chapters have questions"""
        print("\nValidating chapter distribution...")
        
        # Get all chapters
        chapters = self.supabase.table('chapters').select('id, name').execute().data
        
        for chapter in chapters:
            result = self.supabase.table('questions') \
                .select('id', count='exact') \
                .eq('chapter_id', chapter['id']) \
                .execute()
                
            if result.count == 0:
                self.errors.append(
                    f"Chapter '{chapter['name']}' has no questions"
                )
                
    async def validate_explanations(self):
        """Validate all questions have explanations"""
        print("\nValidating explanations...")
        
        # Count questions
        questions_result = self.supabase.table('questions') \
            .select('id', count='exact') \
            .execute()
            
        # Count explanations
        explanations_result = self.supabase.table('question_explanations') \
            .select('question_id', count='exact') \
            .execute()
            
        if questions_result.count != explanations_result.count:
            self.errors.append(
                f"Explanation mismatch: {questions_result.count} questions, "
                f"{explanations_result.count} explanations"
            )
            
    async def validate_test_users(self):
        """Validate test user data"""
        print("\nValidating test users...")
        
        # Count users
        result = self.supabase.table('students') \
            .select('id', count='exact') \
            .execute()
            
        if result.count < 100:
            self.errors.append(
                f"Expected at least 100 test users, found {result.count}"
            )
            
        # Validate tier distribution
        for tier in ['free', 'premium', 'enterprise']:
            result = self.supabase.table('students') \
                .select('id', count='exact') \
                .eq('tier', tier) \
                .execute()
                
            if result.count == 0:
                self.errors.append(f"No users in tier: {tier}")

async def main():
    from dotenv import load_dotenv
    import os
    load_dotenv()
    
    validator = DataValidator(
        os.getenv('SUPABASE_URL'),
        os.getenv('SUPABASE_SERVICE_ROLE_KEY')
    )
    
    success = await validator.validate_all()
    exit(0 if success else 1)

if __name__ == '__main__':
    asyncio.run(main())
```

#### Success Criteria
- [ ] 50,000+ questions imported (180 × 38 years)
- [ ] All 97 chapters have questions
- [ ] 100% answer accuracy verified
- [ ] All questions have explanations
- [ ] 100 test users created
- [ ] Progress data realistic
- [ ] Query performance < 100ms with full data
- [ ] Data validation passed

#### Handoff to Phase 6
- Complete question bank seeded
- Test users available for testing
- All reference data in place
- Performance validated
- Phase 5 epic marked complete

---

### Phases 6-8 Summary

Due to length constraints, Phases 6-8 are documented in the todo list. Here's a quick reference:

**Phase 6: Testing & QA (Weeks 17-19)**
- Unit tests (80%+ coverage)
- Integration tests (API + DB)
- E2E tests (Playwright)
- Performance testing (10,000 concurrent users)
- Security testing

**Phase 7: CI/CD Pipeline (Week 20)**
- GitHub Actions workflows
- Automated deployments to Vercel
- Multi-environment setup (dev/staging/prod)
- Quality gates and checks
- Rollback automation

**Phase 8: Monitoring & Analytics (Week 21)**
- Vercel Analytics integration
- Sentry error tracking
- Business metrics dashboards
- Alert configuration
- User behavior tracking

---

## Success Criteria

### Overall Project Success

- [ ] **Functionality**: All features from PRD implemented
- [ ] **Performance**: Page load < 2s, API response < 200ms
- [ ] **Quality**: 80%+ test coverage, zero critical bugs
- [ ] **Security**: No vulnerabilities, RLS working, GDPR compliant
- [ ] **Scalability**: Supports 100,000+ concurrent users
- [ ] **User Experience**: 4.5+ rating in beta testing
- [ ] **Documentation**: Complete technical and user docs

### Business Metrics Targets

- [ ] **Launch**: Beta launch within 21 weeks
- [ ] **Users**: 5,000 beta users in first month
- [ ] **Retention**: 70%+ monthly active users
- [ ] **Performance**: Students score 20% better than baseline
- [ ] **Cost**: Infrastructure cost < ₹2 lakhs/month
- [ ] **Revenue**: First paying customer within 30 days of launch

---

## Risk Management

### Technical Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| API rate limits (OpenAI) | High | Medium | Implement caching, use cheaper models for non-critical features |
| Database performance at scale | High | Medium | Early load testing, implement caching, use materialized views |
| Vercel bandwidth limits | Medium | Low | Optimize images, use CDN, implement aggressive caching |
| Data import errors | High | Medium | Extensive validation, backup strategies, rollback procedures |

### Business Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Competitor launches similar feature | Medium | High | Focus on differentiation, rapid iteration, user feedback |
| Lower-than-expected conversion | High | Medium | A/B testing pricing, freemium optimization, user research |
| Question bank copyright issues | High | Low | Use only public domain content, legal review, proper licensing |
| Regulatory compliance (DPDP Act) | High | Low | Privacy by design, legal consultation, compliance audits |

### Schedule Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Phase delays | High | Medium | Buffer time in schedule, parallel development with worktrees |
| Key developer unavailability | Medium | Low | Documentation, code reviews, knowledge sharing |
| Third-party service outages | Medium | Medium | Multiple providers, fallback strategies, offline modes |

---

## Resources & References

### Documentation References

1. **Competitor Analysis**
   - `/home/harish/Desktop/NEET2025/question_extractor/pw_live_extraction/PW_LIVE_COMPREHENSIVE_ANALYSIS.md`
   - `/home/harish/Desktop/NEET2025/question_extractor/NEETPREP_COMPLETE_ANALYSIS.md`

2. **Project Requirements**
   - `/home/harish/Desktop/NEETAI/NEET-Prep-AI-PRD-v3.md`
   - `/home/harish/Desktop/NEETAI/NEET Prep AI Platform - Comprehensive System Design.md`

3. **Question Extraction**
   - `/home/harish/Desktop/NEET2025/question_extractor/WARP.md`
   - `/home/harish/Desktop/NEET2025/question_extractor/process_claude.py`

### External Resources

1. **BMAD-METHOD**
   - GitHub: https://github.com/bmad-code-org/BMAD-METHOD
   - MCP Server: bmad-method

2. **Technology Documentation**
   - Next.js 14: https://nextjs.org/docs
   - Supabase: https://supabase.com/docs
   - Vercel: https://vercel.com/docs
   - OpenAI API: https://platform.openai.com/docs

3. **Design Resources**
   - V0 by Vercel: https://v0.dev
   - shadcn/ui: https://ui.shadcn.com
   - Tailwind CSS: https://tailwindcss.com/docs

### Team Roles & Responsibilities

| Role | Responsibilities | Team Size |
|------|------------------|-----------|
| **Product Manager** | Requirements, prioritization, stakeholder communication | 1 |
| **Tech Lead** | Architecture decisions, code reviews, technical guidance | 1 |
| **Frontend Developers** | UI/UX implementation, component library, state management | 2 |
| **Backend Developers** | API development, database design, AI integration | 2 |
| **DevOps Engineer** | CI/CD, monitoring, infrastructure, deployment | 1 |
| **QA Engineer** | Testing strategy, test automation, quality assurance | 1 |
| **Data Engineer** | Question extraction, data pipelines, seeding scripts | 1 |

**Total Team Size**: 9 members

---

## Next Steps

### Immediate Actions (Week 1)

1. **Review this document** with entire team
2. **Set up development environments** for all team members
3. **Create GitHub repository** and invite collaborators
4. **Initialize BMAD issues** using bmad-method MCP
5. **Set up Vercel and Supabase projects**
6. **Begin Phase 0** implementation

### Communication Plan

- **Daily Standups**: 15-minute sync every morning
- **Weekly Sprint Reviews**: Every Friday, demo progress
- **Phase Retrospectives**: At end of each phase
- **Stakeholder Updates**: Bi-weekly executive summary

### Documentation Maintenance

- **Update this document** after each phase completion
- **Document major decisions** in `/docs/decisions/`
- **Maintain changelog** in `/CHANGELOG.md`
- **Update README** for new developers

---

## Conclusion

This master plan provides a comprehensive, step-by-step guide to building the NEET Prep AI Platform from scratch. By following the phased approach, using the specified MCP servers, and adhering to the BMAD-METHOD workflow, we will deliver a production-ready platform within 21 weeks.

The plan is designed to be:
- **Comprehensive**: Covers every aspect from setup to deployment
- **Practical**: Based on proven methodologies and real-world competitor analysis
- **Flexible**: Allows for adjustments while maintaining core objectives
- **Measurable**: Clear success criteria at each phase

**Let's build something amazing! 🚀**

---

**Document Version**: 1.0  
**Last Updated**: January 10, 2025  
**Next Review**: After Phase 0 completion  
**Status**: Ready for Implementation
