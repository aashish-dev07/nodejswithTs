import express, { Request, Response } from "express";
import cors from "cors";
import userRoutes from "./Routes/UserRoutes";
import authRoutes from "./Routes/AuthRoutes";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.middleware";

const app = express();

// Middleware
// Configure CORS with explicit options
app.use(cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: false
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware for debugging
app.use((req: Request, res: Response, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Root route
app.get("/", (req: Request, res: Response) => {
  res.json({
    status: "SUCCESS",
    message: "Welcome to Node + TypeScript API 🚀",
    endpoints: {
      test: "/test",
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        refreshToken: "POST /api/auth/refresh-token",
      },
      users: {
        list: "GET /api/users/listing",
      },
    },
  });
});

// Test route
app.get("/test", (req: Request, res: Response) => {
  res.json({
    status: "SUCCESS",
    message: "Test endpoint is working! 🚀",
  });
});

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

// 404 handler (must be after all routes)
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

export default app;
