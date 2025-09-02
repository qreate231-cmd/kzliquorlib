# Overview

This is a mobile-first e-commerce website for KZ Liquor Store, a premium liquor retailer located at 1th Street Sinkor, Monrovia, Liberia. The application is built as a full-stack solution with a React frontend and Express.js backend, designed to showcase the store's premium liquor inventory and facilitate customer orders through WhatsApp integration.

The website features a sleek, professional design with black, white, and gold color scheme, emphasizing premium branding. Key functionality includes a dynamic menu system, direct WhatsApp ordering, social media integration, and responsive design optimized for mobile devices. The site prominently displays the official KZ Liquor Imports logo image.

## Recent Changes (January 2025)
- Updated store location to "12th Street Sinkor, Monrovia, Liberia" (corrected address)
- Changed store hours to "Monday - Sunday: 10:00 AM - 12:00 AM" (simplified daily hours)
- Updated social media links with new URLs:
  - Instagram: https://www.instagram.com/kzliquorstore?igsh=MWc3Ync2MWs1eTYybw==
  - Facebook: https://www.facebook.com/share/19WFKwiwTj/?mibextid=wwXIfr
- Added new Energy Drinks category with 4 items: Jekonmo ($1.30), RedBull ($1.55), Rox ($1.30), Buffalo ($1.30)
- Integrated actual product images for 50+ menu items replacing placeholder images
- Created ProductImage component for better image loading and error handling
- Updated copyright footer to "© 2025 Qreate Playhaven Group of Companies. All rights reserved."
- **Deployment Configuration Verified (August 14, 2025)**: Resolved static file serving path issue - confirmed build structure is correct with frontend assets building to `dist/public/` and server compiling to `dist/index.js`, ensuring proper static file serving in production

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui design system for consistent, accessible interface components
- **Styling**: Tailwind CSS with custom luxury color palette (black, white, gold) and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API structure with `/api` prefix
- **Data Layer**: In-memory storage implementation with interface abstraction for future database integration
- **Development**: Hot module replacement with Vite integration for seamless development experience

## Data Storage Solutions
- **Current Implementation**: Memory-based storage using Map data structures
- **Database Ready**: Drizzle ORM configured for PostgreSQL with Neon Database serverless connector
- **Schema**: Defined schema for users and menu items with proper TypeScript types
- **Migration System**: Drizzle Kit configured for database migrations

## Component Architecture
- **Design System**: Modular component library following shadcn/ui patterns
- **Layout**: Responsive grid system with mobile-first approach
- **Sections**: Modular page sections (Hero, Menu, Contact) for maintainable code structure
- **Logo System**: Scalable KZ logo component with multiple size variants

## Build and Development
- **Development**: Express server with Vite middleware for HMR
- **Production Build**: Static frontend assets with optimized Express server bundle
- **TypeScript**: Strict type checking with shared types between frontend and backend
- **Asset Management**: Vite handles asset optimization and bundling

# External Dependencies

## Database and ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database (configured but not currently active)
- **Drizzle Kit**: Database migration and schema management tool

## UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Inter Font**: Google Fonts integration for modern typography

## Communication and Social Integration
- **WhatsApp Business API**: Direct messaging integration for customer orders
- **Social Media Links**: Instagram and Facebook integration for brand presence
- **Phone Integration**: Direct call functionality through tel: protocol

## Development Tools
- **Vite**: Fast build tool with plugin ecosystem
- **Replit Integration**: Development environment plugins and runtime error handling
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

## Validation and Forms
- **Zod**: TypeScript-first schema validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Drizzle Zod**: Integration between Drizzle ORM and Zod validation

The application is architected to be easily deployable on Replit while maintaining the flexibility to migrate to other hosting platforms. The separation between storage interface and implementation allows for seamless database integration when needed.