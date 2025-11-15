# elkostart Fashion Showcase

## Overview

elkostart is a premium fashion e-commerce portfolio showcase built as a single-page application. The project presents a luxury clothing brand with a sophisticated dark aesthetic inspired by premium fashion e-commerce platforms. It features a dramatic loading animation, elegant hero section, and product carousel showcasing contemporary fashion collections. The application is optimized for Instagram presentation and serves as a portfolio piece demonstrating modern web development techniques for luxury brand experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (alternative to React Router)
- TanStack Query (React Query) for server state management with built-in caching

**UI Component System**
- shadcn/ui component library with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system using CSS variables for consistent color schemes
- Dark mode as the default theme with manual theme provider control

**Design System**
- Typography hierarchy using Playfair Display (luxury serif) for headlines and Inter (clean sans-serif) for body text
- Consistent spacing scale using Tailwind's 4/6/8/12/16/20/24 unit system
- Custom animation system including typewriter effect for brand name loading sequence
- Responsive layout with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js running on Node.js for HTTP server
- ESM (ES Modules) used throughout the application
- Custom Vite integration for development with HMR support
- Middleware for JSON parsing and request logging

**Data Layer**
- In-memory storage implementation (MemStorage class) for current product data
- Database schema defined with Drizzle ORM pointing to PostgreSQL
- Product data currently hardcoded in shared schema but structured for future database integration
- RESTful API endpoints for product retrieval (`/api/products`, `/api/products/:id`)

**Development Environment**
- Separate development and production build processes
- TypeScript compilation checking without emit
- esbuild for production server bundling

### Application Structure

**Monorepo Layout**
- `/client` - React frontend application with Vite
- `/server` - Express backend with API routes
- `/shared` - Shared TypeScript schemas and types using Zod
- `/attached_assets` - Static image assets for products

**State Management Pattern**
- Server state managed by TanStack Query with custom query client configuration
- Local component state using React hooks
- No global client state management (Redux/Zustand) - relying on composition and prop drilling
- Query functions configured to throw on 401, no automatic refetch behavior

**Routing Strategy**
- Client-side routing handled by Wouter with pattern matching
- Single home route (`/`) with 404 fallback
- API routes prefixed with `/api` and logged separately
- Static file serving in production mode

### External Dependencies

**UI & Styling**
- @radix-ui/* - Comprehensive set of unstyled, accessible component primitives (20+ packages)
- Tailwind CSS with PostCSS for processing and autoprefixer
- class-variance-authority (CVA) for variant-based component styling
- clsx and tailwind-merge for conditional className composition
- Embla Carousel for product image carousels

**Form Management**
- React Hook Form with @hookform/resolvers for form validation
- Zod for runtime type validation and schema definition
- drizzle-zod for automatic Zod schema generation from database schemas

**Database & ORM**
- Drizzle ORM configured for PostgreSQL dialect
- @neondatabase/serverless for serverless PostgreSQL connections
- Database credentials expected via `DATABASE_URL` environment variable
- Migration files configured to output to `/migrations` directory

**Development Tools**
- tsx for running TypeScript files directly in development
- Replit-specific plugins for development environment (cartographer, dev-banner, runtime-error-modal)
- TypeScript with strict mode and ESNext features
- Source map support via @jridgewell/trace-mapping

**Third-Party Services**
- Google Fonts CDN for Playfair Display and Inter typefaces
- No authentication system currently implemented
- No payment processing integration
- No analytics or tracking services

**Asset Management**
- Product images stored locally in `/attached_assets/generated_images/`
- Static image imports in component files using Vite's asset handling
- Image map dictionary for mapping product schema image strings to imported assets
- No CDN or cloud storage integration for images