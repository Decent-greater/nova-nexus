# Nova Nexus - Esports Gaming Website

## Project Overview
This is a full-stack esports gaming website called "Nova Nexus" that provides comprehensive guides, player profiles, and gaming updates. The application is built using modern web technologies with a focus on professional esports content and competitive gaming mastery.

## Project Architecture
- **Framework**: Full-stack JavaScript application with Express.js backend and React frontend
- **Frontend**: React 18 with Vite, Wouter for routing, TanStack Query for data fetching
- **Backend**: Express.js with TypeScript, in-memory storage with option for PostgreSQL
- **UI Components**: shadcn/ui with Radix UI primitives and Tailwind CSS
- **State Management**: TanStack Query for server state, React hooks for local state
- **Styling**: Tailwind CSS with custom CSS variables and animations
- **Build Tool**: Vite with TypeScript support
- **Database**: Currently using in-memory storage (MemStorage), configured for PostgreSQL with Drizzle ORM

## Technology Stack
### Frontend Dependencies
- React 18.3.1 with React DOM
- Wouter 3.3.5 (lightweight routing)
- TanStack React Query 5.60.5 (data fetching)
- Radix UI components (comprehensive UI primitives)
- Tailwind CSS 3.4.17 with animations
- Lucide React (icons)
- Framer Motion 11.13.1 (animations)
- React Hook Form with Zod validation

### Backend Dependencies
- Express.js 4.21.2
- TypeScript 5.6.3
- Drizzle ORM 0.39.1 with Zod schemas
- WebSocket support (ws 8.18.0)
- Session management (express-session, passport)
- PostgreSQL support (@neondatabase/serverless)

## Current Features
1. **Hero Section**: Eye-catching landing page with gaming-focused typography and animations
2. **Navigation**: Professional esports navigation menu
3. **Player Profiles**: Top-ranked esports players showcase
4. **Gaming Guides**: Comprehensive esports guides section
5. **Match Schedules**: Upcoming esports matches display
6. **Responsive Design**: Mobile-friendly layout with Tailwind CSS

## File Structure
```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utilities and query client
│   │   └── hooks/          # Custom React hooks
├── server/                 # Backend Express application
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Storage interface and implementation
│   └── vite.ts            # Vite development server integration
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Drizzle database schemas and Zod types
└── package.json           # Dependencies and scripts
```

## Security Practices
- Client/server separation with clear API boundaries
- Environment-based configuration (development/production)
- Input validation using Zod schemas
- Session management with secure defaults
- No exposed sensitive data in client code
- Proper CORS and security headers implementation

## Development Workflow
- **Dev Server**: `npm run dev` (runs both frontend and backend)
- **Type Checking**: `npm run check` (TypeScript validation)
- **Database**: `npm run db:push` (Drizzle schema sync)
- **Build**: `npm run build` (production build)
- **Port**: Application runs on port 5000 (both API and client)

## User Preferences
*No user preferences have been established yet*

## Recent Changes
- **2025-01-28**: Initial project migration from Figma to Replit environment
- Set up full-stack application structure with proper security practices
- Configured all necessary dependencies and build tools
- Implemented comprehensive UI component library with shadcn/ui
- Created esports-themed gaming website with hero section and player profiles
- Established proper client/server separation architecture

## Migration Status
This project has been successfully migrated from Figma to the Replit environment with:
- ✅ All required packages installed and configured
- ✅ Full-stack architecture properly set up
- ✅ Security best practices implemented
- ✅ Modern development workflow established
- ✅ Responsive esports gaming website ready for deployment

## Next Steps
- Implement authentication system using existing user schema
- Connect to PostgreSQL database for persistent data
- Add more interactive features for gaming guides
- Implement real-time match updates
- Add user registration and profile management
- Expand player profile database with more esports professionals