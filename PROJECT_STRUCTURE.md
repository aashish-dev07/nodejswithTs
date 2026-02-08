# Project Structure

This document describes the folder structure of the TypeScript + Node.js backend project.

## 📁 Folder Structure

```
src/
├── Config/              # Configuration files
│   └── database.ts      # MongoDB connection configuration
│
├── Constants/           # Application constants
│   └── index.ts         # HTTP status codes, error messages, success messages
│
├── Controllers/         # Route controllers (handle HTTP requests/responses)
│   ├── AuthController.ts
│   └── UserControllers.ts
│
├── Helpers/             # Utility helper functions
│   ├── jwt.helper.ts    # JWT token generation and verification
│   ├── password.helper.ts # Password hashing and comparison
│   └── response.helper.ts # Standardized API response helpers
│
├── Middleware/          # Express middleware
│   ├── auth.middleware.ts      # Authentication middleware
│   ├── errorHandler.middleware.ts # Global error handler
│   └── validator.middleware.ts    # Request validation middleware
│
├── Models/              # Mongoose models
│   └── User.ts          # User model schema
│
├── Routes/              # Express route definitions
│   ├── AuthRoutes.ts    # Authentication routes
│   └── UserRoutes.ts    # User routes
│
├── Services/            # Business logic layer
│   ├── AuthService.ts   # Authentication business logic
│   └── UserService.ts   # User business logic
│
├── Types/               # TypeScript type definitions
│   ├── index.ts         # Common types
│   ├── auth.types.ts    # Authentication-related types
│   └── user.types.ts    # User-related types
│
├── Utils/               # General utility functions
│   ├── asyncHandler.ts  # Async route handler wrapper
│   └── logger.ts        # Logging utility
│
├── Validators/          # Request validation functions
│   └── auth.validator.ts # Authentication request validators
│
├── app.ts               # Express app configuration
└── server.ts            # Server entry point
```

## 📝 Description of Each Folder

### **Config/**
Contains configuration files for database connections, environment variables, etc.

### **Constants/**
Application-wide constants like HTTP status codes, error messages, and configuration values.

### **Controllers/**
Handle HTTP requests and responses. Controllers should be thin and delegate business logic to services.

### **Helpers/**
Reusable utility functions that don't contain business logic (JWT, password hashing, response formatting).

### **Middleware/**
Express middleware functions for authentication, error handling, validation, etc.

### **Models/**
Mongoose schemas and models for database entities.

### **Routes**
Define API endpoints and connect them to controllers and middleware.

### **Services/**
Business logic layer. Services contain the core application logic and interact with models.

### **Types/**
TypeScript type definitions and interfaces for type safety across the application.

### **Utils/**
General utility functions that can be used throughout the application.

### **Validators/**
Request validation functions to ensure incoming data meets requirements.

## 🔄 Data Flow

1. **Request** → Routes
2. **Routes** → Middleware (validation, authentication)
3. **Middleware** → Controllers
4. **Controllers** → Services (business logic)
5. **Services** → Models (database operations)
6. **Response** ← Controllers ← Services ← Models

## 🎯 Best Practices

- **Controllers**: Should only handle HTTP-specific logic (request/response)
- **Services**: Should contain all business logic
- **Models**: Should only define data structure and database operations
- **Helpers**: Should be pure functions without side effects
- **Types**: Use TypeScript types for better code safety and IDE support
- **Validators**: Validate input before processing
- **Middleware**: Reusable logic that runs before/after route handlers

