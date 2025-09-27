# Healthcare Symptom Checker

## Overview

HealthCheck is an AI-powered healthcare symptom checker application that helps users analyze their symptoms and provides educational information about potential health conditions. The application guides users through a multi-step symptom assessment process and delivers AI-generated insights with appropriate medical disclaimers.

The system is designed with healthcare-specific design principles, prioritizing accessibility, trust, and user safety. It emphasizes that all provided information is educational and encourages users to consult healthcare professionals for proper medical evaluation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using **React** with **TypeScript** and follows a component-based architecture:

- **State Management**: Uses local React state for managing the multi-step symptom assessment flow with a centralized `AppState` type that tracks user progress through landing, symptom input, guided questions, analysis, and results phases
- **Styling**: Implements **Tailwind CSS** with a custom healthcare-focused design system based on **shadcn/ui** components, featuring medical-appropriate color palettes and accessibility-first design
- **Routing**: Uses **Wouter** for lightweight client-side routing
- **Data Fetching**: Employs **TanStack Query** for server state management and API interactions

The frontend follows a step-by-step wizard pattern guiding users through symptom collection, severity assessment, and result presentation with clear navigation and progress indicators.

### Backend Architecture
The server-side is built with **Express.js** and follows a modular REST API design:

- **Framework**: Node.js with Express for HTTP server functionality
- **API Design**: RESTful endpoints with centralized route registration and error handling middleware
- **Validation**: Uses **Zod** schemas for request validation and type safety
- **Logging**: Implements custom request/response logging middleware for API monitoring

The backend provides a single primary endpoint `/api/analyze-symptoms` that accepts symptom data and returns AI-generated analysis results.

### Data Storage Solutions
The application implements a dual storage approach:

- **Production Database**: Configured for **PostgreSQL** using **Drizzle ORM** with type-safe database operations and schema migrations
- **Development Storage**: Uses in-memory storage (`MemStorage` class) for rapid development and testing without database dependencies
- **Schema Management**: Defines structured schemas for symptom entries with JSON fields for flexible symptom and analysis data storage

### AI Integration
The system integrates **Google Gemini AI** for symptom analysis:

- **AI Service**: Dedicated `symptomAnalysis` service module that formats prompts with medical safety guidelines and constraints
- **Safety Protocols**: Implements strict prompt engineering to ensure AI responses include medical disclaimers, red flag warnings, and appropriate guidance for seeking medical attention
- **Response Structure**: Enforces structured JSON responses with categorized conditions, confidence scores, self-care recommendations, and emergency warnings

### Component Architecture
The UI is organized into specialized healthcare components:

- **Multi-step Wizard**: Landing page, symptom input, guided questions, loading states, and results display
- **Design System**: Healthcare-specific Material Design adaptation with medical color schemes, accessibility features, and trust-building visual elements
- **Theme Support**: Light/dark mode theming with healthcare-appropriate color variations

### Security and Safety Features
The application prioritizes user safety through:

- **Medical Disclaimers**: Consistent messaging that information is educational, not diagnostic
- **Red Flag Detection**: AI-powered identification of symptoms requiring immediate medical attention
- **Professional Guidance**: Clear recommendations for when to seek healthcare professional consultation
- **Data Validation**: Comprehensive input validation to ensure data integrity and prevent malicious input

## External Dependencies

### Core Framework Dependencies
- **React & TypeScript**: Frontend framework with type safety
- **Express.js**: Backend HTTP server framework
- **Vite**: Build tool and development server

### UI and Styling
- **shadcn/ui**: Component library based on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom healthcare design tokens
- **Radix UI**: Accessible component primitives for complex UI interactions
- **Lucide React**: Icon library for consistent healthcare-appropriate iconography

### Data Management
- **Drizzle ORM**: Type-safe PostgreSQL database toolkit
- **Neon Database**: PostgreSQL-compatible serverless database provider
- **TanStack Query**: Server state management and caching
- **Zod**: Schema validation and type inference

### AI Services
- **Google Gemini AI**: Large language model for symptom analysis and medical content generation

### Development and Build Tools
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution for development server

### Additional Utilities
- **React Hook Form**: Form management with validation
- **date-fns**: Date manipulation and formatting
- **Wouter**: Lightweight routing library
- **class-variance-authority**: Type-safe variant management for components