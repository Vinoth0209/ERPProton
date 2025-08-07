# Overview

This is a comprehensive Enterprise Resource Planning (ERP) system built as a full-stack web application. The system provides unified business management capabilities including finance, human resources, supply chain, sales, and project management modules. It features a modern React-based frontend with a responsive design system, an Express.js backend with RESTful APIs, and PostgreSQL database integration through Drizzle ORM. The application is designed to serve multiple user roles from executives to general employees, with role-based navigation and access control.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built using **React 18** with **TypeScript** and follows a component-based architecture. The application uses **Wouter** for client-side routing instead of React Router, providing a lightweight navigation solution. State management is handled through **TanStack Query** (React Query) for server state and React's built-in state management for local component state.

The UI follows a **design system approach** using **shadcn/ui components** with **Tailwind CSS** for styling. The design system includes comprehensive component variants, theming support with CSS custom properties, and a consistent color palette supporting both light and dark modes. The layout uses a **sidebar navigation pattern** with role-based menu items and responsive behavior for mobile devices.

## Backend Architecture
The server is built with **Express.js** and follows a **layered architecture** pattern. The main layers include:

- **Route layer**: Handles HTTP requests and responses, input validation using Zod schemas
- **Storage layer**: Abstracts database operations and business logic
- **Database layer**: PostgreSQL with Drizzle ORM for type-safe queries

The API follows **RESTful conventions** with consistent error handling and logging middleware. Authentication is handled through **Replit Auth** integration with OpenID Connect, providing session-based authentication with PostgreSQL session storage.

## Database Design
The system uses **PostgreSQL** as the primary database with **Drizzle ORM** for schema definition and migrations. The database schema follows a **modular approach** with separate table groups for each business domain:

- **User Management**: Users and sessions tables
- **Finance Module**: Customers, invoices, expenses with status enums
- **HR Module**: Employees, departments, leave requests
- **Supply Chain**: Suppliers, products, purchase orders
- **Sales**: Sales orders, leads, opportunities
- **Project Management**: Projects and tasks

All tables include proper indexing, foreign key relationships, and use PostgreSQL-specific features like enums for status fields.

## Design System
The application implements a **comprehensive design system** based on shadcn/ui components with extensive customization. Key features include:

- **Typography scale**: Defined heading hierarchy and body text styles
- **Color system**: Primary, secondary, semantic colors with CSS custom properties
- **Component variants**: Consistent button states, form components, and data display
- **Responsive design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## Development Workflow
The project uses **modern development tooling**:

- **Vite** for fast development and optimized builds
- **TypeScript** with strict mode for type safety
- **ESBuild** for server bundling in production
- **Drizzle Kit** for database schema management and migrations

The build process creates both client bundles and server bundles, with the client being served as static files in production while the server runs as a Node.js application.

# External Dependencies

## Authentication & Session Management
- **Replit Auth**: OpenID Connect integration for user authentication
- **express-session**: Session management with PostgreSQL storage via connect-pg-simple
- **passport**: Authentication middleware with OpenID strategy

## Database & ORM
- **@neondatabase/serverless**: PostgreSQL connection pooling optimized for serverless environments
- **drizzle-orm**: Type-safe ORM with schema-first approach
- **drizzle-kit**: CLI tool for database migrations and schema management

## UI & Styling
- **@radix-ui/react-***: Headless UI primitives for accessibility and behavior
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library for consistent iconography

## Data Fetching & Forms
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form handling with validation
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema definition

## Charts & Visualization
- **recharts**: Chart library for dashboard visualizations and reporting

## Development & Build Tools
- **vite**: Development server and build tool
- **@vitejs/plugin-react**: React integration for Vite
- **esbuild**: Fast JavaScript bundler for server code
- **typescript**: Static type checking
- **postcss & autoprefixer**: CSS processing pipeline