# ExecPath - Executive Coaching & Learning Platform

## Overview

ExecPath is an executive coaching platform that combines goal-setting, curated course discovery, calendar integration, and AI-powered recommendations. The platform helps time-constrained executives achieve their professional development goals through automatic scheduling, personalized learning paths, and intelligent course matching.

**Core Value Proposition:** Executive-focused learning platform with calendar-aware scheduling, AI course recommendations, and curated content from top providers (Harvard Business School, MIT Sloan, Stanford GSB, Wharton, etc.).

**Key Features:**
- Goal and milestone tracking with progress visualization
- AI-powered course recommendations based on user goals
- Calendar integration for automatic study block scheduling
- Curated course catalog from premium providers
- Progress tracking and analytics dashboard

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework:** React with TypeScript using Vite as the build tool

**UI Component System:**
- **Design System:** shadcn/ui components built on Radix UI primitives
- **Styling:** Tailwind CSS with custom design tokens following productivity-focused aesthetics (inspired by Linear, Notion, Asana)
- **Color Scheme:** Professional palette with primary blue (#0A66FF), neutral backgrounds, and high contrast ratios for accessibility
- **Typography:** Inter for headings/body, Source Code Pro for code/monospace

**State Management:**
- **Data Fetching:** TanStack Query (React Query) for server state management
- **Local State:** React hooks (useState, useEffect)
- **Routing:** Wouter for lightweight client-side routing

**Key Pages:**
- Landing page with hero section, features, testimonials
- Dashboard with stats, goals, study blocks, and recommendations
- Goals management page with milestone tracking
- Courses catalog with search and filtering
- Calendar view for study block management

**Design Principles:**
- Productivity-first interface with minimal distractions
- Card-based layouts with hover effects for interactivity
- Consistent spacing using Tailwind's 8px grid system
- Mobile-responsive design with breakpoint considerations

### Backend Architecture

**Server Framework:** Express.js with TypeScript running on Node.js

**API Design:**
- RESTful endpoints under `/api/*` namespace
- JSON request/response format
- Session-based authentication with cookies

**Core API Routes:**
- `/api/auth/*` - Authentication endpoints
- `/api/goals` - Goal CRUD operations
- `/api/milestones` - Milestone management
- `/api/courses` - Course catalog access
- `/api/enrollments` - User course enrollments
- `/api/study-blocks` - Calendar event management
- `/api/recommendations` - AI-powered course suggestions

**Middleware Stack:**
- Body parsing (JSON and URL-encoded)
- Session management with connect-pg-simple
- Request logging with response time tracking
- Authentication middleware (isAuthenticated guard)

**Development Setup:**
- Vite dev server in middleware mode for HMR
- Automatic server restart via tsx in development
- Production build combines Vite frontend + esbuild backend bundle

### Data Storage

**Database:** PostgreSQL (configured for Neon serverless)

**ORM:** Drizzle ORM for type-safe database operations

**Schema Design:**

**Core Tables:**
- `users` - User profiles with Replit Auth integration
- `sessions` - Express session storage (required for auth)
- `goals` - User learning objectives with progress tracking
- `milestones` - Measurable checkpoints within goals
- `courses` - Curated course catalog with metadata
- `enrollments` - User course registrations with completion status
- `study_blocks` - Calendar events for scheduled learning time
- `recommendations` - AI-generated course suggestions linked to goals

**Key Relationships:**
- Users → Goals (one-to-many)
- Goals → Milestones (one-to-many)
- Users → Enrollments → Courses
- Users → Study Blocks
- Goals → Recommendations → Courses

**Database Access Pattern:**
- Connection pooling via @neondatabase/serverless
- WebSocket support for Neon serverless connections
- Schema migrations managed through drizzle-kit
- Type-safe queries with Drizzle's query builder

### Authentication & Authorization

**Auth Provider:** Replit Auth (OpenID Connect)

**Implementation:**
- Passport.js with OpenID Client strategy
- Session-based authentication using express-session
- PostgreSQL session store (connect-pg-simple)
- JWT access/refresh token management
- User profile syncing from OIDC claims

**Security:**
- HTTP-only cookies for session tokens
- Secure cookie flag in production
- Session TTL: 7 days
- CSRF protection through session validation
- Route guards via `isAuthenticated` middleware

**User Data Flow:**
1. OAuth redirect to Replit OIDC provider
2. Token exchange and user claim extraction
3. Upsert user record in database
4. Session creation and cookie issuance
5. Frontend user state via `/api/auth/user` endpoint

## External Dependencies

### Third-Party Services

**Replit Integrations:**
- **Replit Auth:** OpenID Connect provider for user authentication
- **Replit AI Integrations:** OpenAI-compatible API for course recommendations (no API key required)
- **Replit Connectors:** Google Calendar integration for study block synchronization

**Google Calendar API:**
- Calendar event creation, updates, and deletion
- OAuth token management through Replit Connectors
- Automatic study block synchronization

**AI Services:**
- OpenAI-compatible API via Replit AI Integrations
- Used for intelligent course-to-goal matching
- Generates personalized learning path recommendations

### Key Libraries

**Frontend:**
- `@tanstack/react-query` - Server state management
- `@radix-ui/*` - Headless UI component primitives
- `wouter` - Lightweight routing
- `date-fns` - Date manipulation and formatting
- `zod` - Runtime type validation
- `react-hook-form` - Form state management
- `class-variance-authority` - Component variant management

**Backend:**
- `drizzle-orm` - Type-safe ORM
- `@neondatabase/serverless` - PostgreSQL client
- `passport` - Authentication middleware
- `openid-client` - OIDC authentication
- `express-session` - Session management
- `connect-pg-simple` - PostgreSQL session store
- `googleapis` - Google Calendar API client

**Development:**
- `vite` - Frontend build tool and dev server
- `typescript` - Type safety across stack
- `tsx` - TypeScript execution for development
- `esbuild` - Fast production bundling
- `tailwindcss` - Utility-first CSS framework

### Database Provider

**Neon Serverless PostgreSQL:**
- Configured via `DATABASE_URL` environment variable
- WebSocket connections for serverless compatibility
- Automatic connection pooling
- Schema managed through Drizzle migrations

### Environment Variables

**Required:**
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Express session encryption key
- `ISSUER_URL` - OIDC provider URL (Replit)
- `REPL_ID` - Replit deployment identifier

**Optional:**
- `AI_INTEGRATIONS_OPENAI_BASE_URL` - AI API endpoint
- `AI_INTEGRATIONS_OPENAI_API_KEY` - AI API credentials
- `REPLIT_CONNECTORS_HOSTNAME` - Connectors service endpoint
- `REPL_IDENTITY` / `WEB_REPL_RENEWAL` - Connector authentication