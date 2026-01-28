# IMAX Healthcare

## Overview

IMAX Healthcare is a bilingual (English/Spanish) healthcare services company website. The application showcases healthcare management services, allows visitors to submit contact requests, and schedule demos. It features a modern, animated UI with a VIBGYOR-inspired professional color palette.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for page transitions and interactive effects
- **Forms**: React Hook Form with Zod validation
- **Internationalization**: Custom hook-based language system supporting English and Spanish

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod schemas for type-safe request/response handling
- **Build Tool**: Custom build script using esbuild for server, Vite for client

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: shared/schema.ts contains all database table definitions
- **Migrations**: Drizzle Kit for schema migrations (db:push command)

### Key Design Patterns
- **Shared Types**: Schema and route definitions in /shared directory are used by both frontend and backend
- **Type-safe API**: Routes defined with Zod schemas ensure type safety across the stack
- **Component Library**: shadcn/ui components in client/src/components/ui provide consistent styling

### Project Structure
```
├── client/          # React frontend
│   └── src/
│       ├── components/  # UI components
│       ├── hooks/       # Custom React hooks
│       ├── pages/       # Page components
│       └── lib/         # Utilities
├── server/          # Express backend
├── shared/          # Shared types and schemas
└── migrations/      # Database migrations
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via DATABASE_URL environment variable
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI/Frontend Libraries
- **Radix UI**: Primitive components for accessibility (dialog, dropdown, tooltip, etc.)
- **Embla Carousel**: Carousel functionality
- **Recharts**: Charting library for data visualization
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend dev server with HMR
- **Drizzle Kit**: Database migration tool
- **esbuild**: Server bundling for production