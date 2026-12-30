# AnatomiX 3D Architecture

## Frontend

The Next.js frontend uses the App Router and JavaScript-only source code.
Browser-dependent 3D code must be isolated in `src/components/3d/` and use
Client Components.

Planned module boundaries:

- `src/components/layout/` - application shell and navigation
- `src/components/ui/` - reusable interface primitives
- `src/components/3d/` - Three.js and React Three Fiber components
- `src/features/` - feature-owned flows and state
- `src/stores/` - Zustand stores
- `src/lib/` - frontend integrations and utilities

## Backend

The Express backend is independent from the Next.js frontend. It owns MongoDB,
Mongoose, Gemini integration, validation, and server-side secrets.

Planned module boundaries:

- `src/routes/` - HTTP route definitions
- `src/controllers/` - request and response coordination
- `src/models/` - Mongoose models
- `src/services/` - Gemini and domain services
- `src/middleware/` - cross-cutting HTTP middleware
- `src/config/` - environment and database configuration
