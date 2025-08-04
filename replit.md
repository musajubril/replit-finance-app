# Overview

My Financial Goals is a personal finance application designed to help users track their monthly budget, monitor progress toward savings goals, and maintain financial awareness through daily data logging. The app focuses on Nigerian users with Naira (NGN) as the default currency, though it supports multiple currencies. It provides a comprehensive dashboard view of financial status, transaction management, savings goal tracking, and data visualization to help users achieve their financial objectives.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with route-based organization
- **Data Storage**: In-memory storage with interface-based architecture for future database integration
- **Session Management**: Prepared for PostgreSQL sessions with connect-pg-simple

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in shared/schema.ts with tables for users, savings goals, transactions, and monthly budgets
- **Validation**: Zod schemas generated from Drizzle table definitions
- **Migration**: Drizzle Kit for database migrations

## Key Data Models
- **Users**: Profile information with currency preferences
- **Savings Goals**: Named goals with target amounts, current progress, and color coding
- **Transactions**: Income/expense entries with categorization and monthly grouping
- **Monthly Budgets**: Aggregated financial summaries by month

## Component Architecture
- **Layout Components**: Header with notifications and bottom navigation for mobile
- **Dashboard Components**: Financial summary cards, charts, quick actions, and goal progress
- **Modal System**: Reusable modals for adding transactions and updating goals
- **UI Components**: Comprehensive design system based on Shadcn/ui

## Data Visualization
- **Charting**: Chart.js integration for income/expense visualization
- **Progress Tracking**: Custom progress bars for savings goals
- **Mobile-First Design**: Responsive layouts with mobile bottom navigation

## Development Architecture
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Shared Types**: Common TypeScript types and schemas in shared directory
- **Build Process**: Vite for frontend, esbuild for backend production builds
- **Development Server**: Integrated Vite dev server with Express API

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver for database connectivity
- **drizzle-orm & drizzle-kit**: Type-safe ORM and migration toolkit for PostgreSQL
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form & @hookform/resolvers**: Form handling with validation
- **zod & drizzle-zod**: Schema validation and type generation

## UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives (20+ components)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility
- **lucide-react**: Icon library

## Data Visualization and Utilities
- **chart.js**: Canvas-based charting library for financial data visualization
- **date-fns**: Date manipulation and formatting utilities
- **wouter**: Lightweight client-side routing
- **cmdk**: Command palette component

## Development and Build Tools
- **vite**: Frontend build tool and development server
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

## Database and Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **nanoid**: URL-safe unique ID generation

The application is designed as a full-stack TypeScript monorepo with a focus on type safety, modern development practices, and a mobile-first user experience for personal financial management.