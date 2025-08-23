# Overview

This is a solar energy company website for "Nortvolt Solar" - a Swedish solar panel installation company. The application is a full-stack web solution featuring a marketing landing page with an AI voice assistant widget for customer engagement. The site includes sections for services, benefits, installations gallery, and a contact form for lead generation.

The application uses a modern React frontend with a Node.js Express backend, showcasing solar energy solutions with bilingual content (Swedish) and comprehensive UI components for an engaging user experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development/building
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: TanStack Query (React Query) for server state and data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints with JSON responses
- **Validation**: Zod schemas for request/response validation
- **Storage**: In-memory storage implementation with interface for easy database migration
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: User management and contact form submissions
- **Tables**: 
  - `users` - User authentication (username, password)
  - `contacts` - Contact form submissions (name, email, phone, property type, message)

## Development Tools
- **Build System**: Vite with custom configuration for client/server separation
- **Development Server**: Hot module replacement with middleware integration
- **TypeScript**: Strict type checking across frontend, backend, and shared schemas
- **Path Aliases**: Organized imports with `@/` for client, `@shared/` for shared code

## Key Features
- **AI Voice Widget**: Placeholder implementation for AI voice assistant integration
- **Contact Management**: Form submission with validation and storage
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Component System**: Reusable UI components with consistent styling
- **SEO Optimization**: Proper HTML structure and meta tags for search engines

# External Dependencies

## Core Technologies
- **Database**: PostgreSQL (configured via Drizzle but using in-memory storage currently)
- **Database Driver**: @neondatabase/serverless for Neon PostgreSQL
- **ORM**: Drizzle ORM with drizzle-kit for migrations
- **Validation**: Zod for schema validation with drizzle-zod integration

## UI/UX Libraries
- **Component Library**: Radix UI primitives (@radix-ui/react-*)
- **Styling**: Tailwind CSS with class-variance-authority for variant management
- **Icons**: Lucide React for consistent iconography
- **Carousel**: Embla Carousel for image galleries
- **Utilities**: clsx and tailwind-merge for conditional styling

## Development Dependencies
- **Type Safety**: TypeScript with strict configuration
- **Build Tools**: Vite with React plugin and development enhancements
- **Form Management**: React Hook Form with Zod resolvers
- **Data Fetching**: TanStack React Query for server state management
- **Development**: Replit-specific plugins for development environment integration

## Future Integrations (Placeholders)
- **AI Voice Assistant**: Widget integration points prepared for external AI service
- **Analytics**: Ready for implementation of user tracking and behavior analysis
- **Payment Processing**: Structure prepared for solar panel pricing and payment systems
- **CMS Integration**: Content structure ready for dynamic content management