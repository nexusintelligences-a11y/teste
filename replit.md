# Lipi - Notion Clone

## Overview
Lipi is a SaaS web application and Notion.so replica featuring real-time collaboration and customizable workspaces. Built using Next.js 15, shadcn/ui, TailwindCSS, and PostgreSQL with Drizzle ORM.

## Project Status 
✅ **Successfully imported and configured for Replit environment**

## Recent Changes (September 21, 2025)
- ✅ **Major Consolidation Completed**: Simplified application from complex Notion clone to minimal dashboard
- ✅ **Authentication Removed**: Completely removed NextAuth.js, login/signup pages, and all auth-related components
- ✅ **Platform/Marketing Removed**: Deleted lobby pages, marketing components, and site header/footer
- ✅ **UI Components Consolidated**: Merged multiple component files into single components/ui.tsx file
- ✅ **Database Simplified**: Removed complex database queries, kept minimal schema
- ✅ **Fixed Import Errors**: Created essential files (providers.tsx, fonts.ts, utils.ts, site.ts)
- ✅ **File Count Reduced**: From ~400 files down to 191 files (significant progress toward <100 goal)
- ✅ **Dashboard Functional**: Clean, minimal dashboard with workspace creation functionality

## Architecture
- **Frontend**: Next.js 15 with React 19 RC and Turbopack
- **Backend**: Next.js API routes with NextAuth.js authentication
- **Database**: PostgreSQL with Drizzle ORM
- **UI**: shadcn/ui components with TailwindCSS
- **Authentication**: NextAuth.js with Google, GitHub, and credentials providers
- **Deployment**: Configured for Replit autoscale deployment

## Key Features
- User authentication (OAuth + credentials)
- Workspace management
- File and folder organization
- Collaborative editing capabilities
- Subscription management integration
- Real-time updates

## Environment Configuration
The application requires several environment variables:
- `DATABASE_URL`: PostgreSQL connection (automatically configured)
- `NEXTAUTH_*`: Authentication configuration
- OAuth provider credentials (Google, GitHub)
- Optional: Redis for rate limiting

## Current State
- ✅ Dependencies installed
- ✅ Database schema created and migrated
- ✅ Development server running on port 5000
- ✅ Authentication system configured
- ✅ Ready for development and deployment

## Technology Stack
- Next.js 15.0.4-canary with App Router
- React 19 RC with React Compiler
- TypeScript
- TailwindCSS + shadcn/ui
- Drizzle ORM + PostgreSQL
- NextAuth.js
- Bun as package manager

## Development Notes
- Uses Turbopack for faster development builds
- Environment validation can be skipped with SKIP_ENV_VALIDATION=true
- Redis rate limiting is optional and disabled by default
- Font optimization includes custom Cal Sans and Virgil fonts